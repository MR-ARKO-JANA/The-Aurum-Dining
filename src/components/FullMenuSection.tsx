import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, X } from 'lucide-react';
import {
  MENU_EDITIONS,
  MENU_ITEMS,
  MenuEditionId,
  DietaryType,
  MenuItem,
} from '../data/menuData';

const CATEGORY_IMAGE_POOL: Record<string, string[]> = {
  Soup: [
    '/media/dishes/dish-mushroom-soup.jpg',
    '/media/signature-8.jpg',
    '/media/chef-plating.jpg',
  ],
  Salad: [
    '/media/dishes/dish-salad-mezze.jpg',
    '/media/dishes/dish-som-tom.jpg',
    '/media/spread-continental.jpg',
    '/media/chef-plating.jpg',
  ],
  'European Starters': [
    '/media/dishes/dish-bruschetta.jpg',
    '/media/dishes/dish-nachos.jpg',
    '/media/dishes/dish-souvlaki.jpg',
    '/media/dishes/dish-salad-mezze.jpg',
    '/media/gourmet-burger.jpg',
    '/media/signature-1.jpg',
    '/media/signature-7.jpg',
  ],
  'European Mains': [
    '/media/dishes/dish-pasta-european.jpg',
    '/media/dishes/dish-fish-meuniere.jpg',
    '/media/chef-plating.jpg',
    '/media/spread-continental.jpg',
    '/media/herb-cutlet.jpg',
  ],
  'Thin Crusted Pizza': [
    '/media/burrata-pizza.jpg',
    '/media/dishes/dish-pizza-gourmet.jpg',
    '/media/spread-continental.jpg',
  ],
  'Awadhi Cuisine Bhatti': [
    '/media/dishes/dish-awadhi-kebab.jpg',
    '/media/dishes/dish-pesto-paneer.jpg',
    '/media/herb-cutlet.jpg',
    '/media/signature-1.jpg',
    '/media/signature-2.jpg',
  ],
  'Oriental Starter': [
    '/media/dishes/dish-chilli-babycorn.jpg',
    '/media/dishes/dish-drums-heaven.jpg',
    '/media/dishes/dish-oriental-paneer.jpg',
    '/media/signature-2.jpg',
    '/media/signature-3.jpg',
    '/media/signature-6.jpg',
  ],
  'Oriental Mains': [
    '/media/dishes/dish-oriental-paneer.jpg',
    '/media/signature-3.jpg',
    '/media/dishes/dish-drums-heaven.jpg',
    '/media/dishes/dish-chilli-babycorn.jpg',
    '/media/signature-2.jpg',
  ],
  'Rice / Noodles / Curry': [
    '/media/signature-4.jpg',
    '/media/signature-5.jpg',
    '/media/dishes/dish-fried-rice-curry.jpg',
    '/media/dishes/dish-thai-green-curry.jpg',
    '/media/signature-7.jpg',
  ],
  'Non-Veg Speciality & Mains': [
    '/media/dishes/dish-indian-curry-nv.jpg',
    '/media/dishes/dish-kancha-lanka-murgi.jpg',
    '/media/signature-1.jpg',
    '/media/signature-7.jpg',
    '/media/herb-cutlet.jpg',
  ],
  'Vegetarian Mains': [
    '/media/dishes/dish-paneer-veg.jpg',
    '/media/dishes/dish-dal-makhani.jpg',
    '/media/dishes/dish-pesto-paneer.jpg',
  ],
  Lentils: [
    '/media/dishes/dish-dal-makhani.jpg',
    '/media/dishes/dish-paneer-veg.jpg',
  ],
  'Biryani & Pulao': [
    '/media/dishes/dish-biryani.jpg',
    '/media/dishes/dish-fried-rice-curry.jpg',
    '/media/dishes/dish-indian-curry-nv.jpg',
  ],
  'Accompaniments & Bread': [
    '/media/dishes/dish-tandoori-bread.jpg',
    '/media/dishes/dish-salad-mezze.jpg',
    '/media/dishes/dish-som-tom.jpg',
  ],
  Dessert: [
    '/media/dishes/dish-dessert.jpg',
    '/media/dishes/dish-caramel-custard.jpg',
    '/media/spread-continental.jpg',
  ],
};

function getDishImage(item: MenuItem, index = 0): string {
  if (item.image) return item.image;
  const pool = CATEGORY_IMAGE_POOL[item.category];
  if (pool && pool.length > 0) {
    return pool[index % pool.length];
  }
  return '/media/chef-plating.jpg';
}

export const FullMenuSection: React.FC = () => {
  const [edition, setEdition] = useState<MenuEditionId>('descriptive');
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<'All' | DietaryType>('All');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedDish, setSelectedDish] = useState<{ item: MenuItem; image: string } | null>(null);

  useEffect(() => {
    if (!selectedDish) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDish]);

  const editionItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.edition === edition),
    [edition]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(editionItems.map((i) => i.category)));
    return ['All', ...unique];
  }, [editionItems]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = editionItems.filter((item) => {
      if (dietFilter !== 'All' && item.dietary !== dietFilter) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });

    // Assign each item an image (explicit first, then rotating category pool)
    const catCount: Record<string, number> = {};
    const withImages = matched.map((item) => {
      const idx = catCount[item.category] ?? 0;
      catCount[item.category] = idx + 1;
      return { item, image: getDishImage(item, idx) };
    });

    // Place one dish per unique photo at the top; move repeated photos below
    const seen = new Set<string>();
    const uniqueTop: typeof withImages = [];
    const repeatedBottom: typeof withImages = [];

    for (const entry of withImages) {
      if (!seen.has(entry.image)) {
        seen.add(entry.image);
        uniqueTop.push(entry);
      } else {
        repeatedBottom.push(entry);
      }
    }

    return [...uniqueTop, ...repeatedBottom];
  }, [editionItems, dietFilter, activeCategory, search]);

  const handleEditionChange = (next: MenuEditionId) => {
    setEdition(next);
    setActiveCategory('All');
  };

  const currentEditionMeta = MENU_EDITIONS.find((e) => e.id === edition);

  return (
    <section
      id="full-menu"
      className="relative z-30 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#F9F4EB] text-[#181412] py-16 sm:py-24 shadow-[0_-20px_50px_rgba(0,0,0,0.45)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9E7B1E] mb-2">
              Curated Gastronomy • INR (₹)
            </p>
            <h2
              className="font-display font-semibold text-[#0D0B0A]"
              style={{ fontSize: 'clamp(1.85rem, 4vw, 3.15rem)' }}
            >
              The Royal <span className="italic text-[#9E7B1E]">Menu</span>
            </h2>
            {currentEditionMeta && (
              <p className="mt-1.5 text-sm text-[#181412]/70">
                {currentEditionMeta.subtitle} • Tap any dish to view details
              </p>
            )}
          </div>

          {/* Edition / Menu Header Badge */}
          {MENU_EDITIONS.length > 1 ? (
            <div
              role="tablist"
              aria-label="Menu editions"
              className="flex flex-wrap gap-2 bg-[#EFE6D5] p-1.5 rounded-2xl border border-[#D4AF37]/35"
            >
              {MENU_EDITIONS.map((ed) => {
                const active = ed.id === edition;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleEditionChange(ed.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      active
                        ? 'bg-[#0D0B0A] text-[#F5D77F] shadow-md'
                        : 'text-[#181412]/75 hover:text-[#0D0B0A]'
                    }`}
                  >
                    {ed.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="px-4 py-2.5 rounded-2xl bg-[#0D0B0A] text-[#F5D77F] text-xs font-semibold tracking-wider uppercase border border-[#D4AF37]/40">
              {currentEditionMeta?.label} • {editionItems.length} Dishes
            </div>
          )}
        </div>

        {/* Search + Dietary Filter Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 mb-5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#9E7B1E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="menu-search"
              name="menu-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes, ingredients, or cuisine..."
              aria-label="Search menu dishes"
              className="w-full min-h-[44px] pl-11 pr-4 rounded-full bg-white border border-[#D4AF37]/40 text-sm text-[#0D0B0A] placeholder:text-[#181412]/45 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <div className="flex items-center gap-2">
            {(['All', 'Veg', 'Non-Veg'] as const).map((diet) => {
              const active = dietFilter === diet;
              return (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setDietFilter(diet)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase border transition-all ${
                    active
                      ? 'bg-[#0D0B0A] border-[#0D0B0A] text-[#F5D77F]'
                      : 'bg-white border-[#D4AF37]/35 text-[#181412]/80 hover:border-[#9E7B1E]'
                  }`}
                >
                  {diet}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Horizontal Category Bar */}
        <div className="sticky top-[64px] z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-[#F9F4EB]/95 backdrop-blur-sm border-y border-[#D4AF37]/25 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                    active
                      ? 'gold-gradient-bg text-[#0D0B0A] shadow-sm'
                      : 'bg-white/80 border border-[#D4AF37]/30 text-[#181412]/80 hover:border-[#9E7B1E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid: 1 col mobile / 2 cols desktop */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-[#D4AF37]/30 bg-white/70 p-10 text-center">
            <p className="font-display text-xl text-[#0D0B0A]">No matching dishes found</p>
            <p className="mt-1 text-sm text-[#181412]/65">
              Try clearing your search or switching dietary filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredItems.map(({ item, image: imgSrc }) => {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDish({ item, image: imgSrc })}
                  className="w-full text-left rounded-2xl bg-white border border-[#D4AF37]/30 p-4 sm:p-5 flex gap-4 items-start shadow-[0_8px_24px_rgba(13,11,10,0.05)] hover:border-[#9E7B1E] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(13,11,10,0.1)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <img
                    src={imgSrc}
                    alt={item.name}
                    loading="lazy"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0 border border-[#D4AF37]/30"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ${
                              item.dietary === 'Veg'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                                : 'bg-rose-50 text-[#C84B31] border border-[#C84B31]/30'
                            }`}
                          >
                            {item.dietary}
                          </span>
                          {item.isSignature && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#F9F4EB] text-[#9E7B1E] border border-[#D4AF37]/50">
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>Signature</span>
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-[#0D0B0A] mt-1.5 leading-snug">
                          {item.name}
                        </h3>
                      </div>

                      <span className="font-sans text-base sm:text-lg font-bold text-[#9E7B1E] shrink-0 text-right tabular-nums leading-none pt-0.5">
                        {item.priceLabel ?? `₹${item.price}`}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs sm:text-sm text-[#181412]/75 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                    <p className="mt-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#9E7B1E]/80">
                      {item.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Dish Detail Pop-up Card */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-label={selectedDish.item.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#FFFAF1] text-[#181412] border border-[#D4AF37]/60 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                aria-label="Close dish details"
                className="absolute top-3.5 right-3.5 z-10 w-[44px] h-[44px] rounded-full bg-[#0D0B0A]/85 text-[#F5D77F] border border-[#D4AF37]/50 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] w-full overflow-hidden bg-[#181412]">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full ${
                      selectedDish.item.dietary === 'Veg'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                        : 'bg-rose-50 text-[#C84B31] border border-[#C84B31]/30'
                    }`}
                  >
                    {selectedDish.item.dietary}
                  </span>
                  {selectedDish.item.isSignature && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#F9F4EB] text-[#9E7B1E] border border-[#D4AF37]/50">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>Signature</span>
                    </span>
                  )}
                  <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#9E7B1E]">
                    {selectedDish.item.category}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-[#0D0B0A] leading-snug">
                    {selectedDish.item.name}
                  </h3>
                  <span className="font-sans text-xl font-bold text-[#9E7B1E] shrink-0 tabular-nums leading-none pt-1">
                    {selectedDish.item.priceLabel ?? `₹${selectedDish.item.price}`}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#181412]/80 leading-relaxed">
                  {selectedDish.item.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#D4AF37]/25 flex items-center justify-between text-xs text-[#9E7B1E]">
                  <span>Available for Dine-In &amp; Bespoke Catering</span>
                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    className="font-semibold uppercase tracking-wider hover:underline"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
