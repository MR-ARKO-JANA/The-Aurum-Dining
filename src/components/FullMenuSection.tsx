import React, { useMemo, useState } from 'react';
import { Search, Sparkles, UtensilsCrossed } from 'lucide-react';
import {
  MENU_EDITIONS,
  MENU_ITEMS,
  MenuEditionId,
  DietaryType,
} from '../data/menuData';

export const FullMenuSection: React.FC = () => {
  const [edition, setEdition] = useState<MenuEditionId>('descriptive');
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<'All' | DietaryType>('All');
  const [activeCategory, setActiveCategory] = useState<string>('All');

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
    return editionItems.filter((item) => {
      if (dietFilter !== 'All' && item.dietary !== dietFilter) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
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
                {currentEditionMeta.subtitle}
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
        <div className="sticky top-[68px] z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-[#F9F4EB]/95 backdrop-blur-sm border-y border-[#D4AF37]/25 mb-8">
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
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-[#D4AF37]/30 p-4 sm:p-5 flex gap-4 items-start shadow-[0_8px_24px_rgba(13,11,10,0.05)] hover:border-[#9E7B1E]/60 transition-colors"
              >
                {/* Thumbnail or Styled Dark-Gold / Warm-Ivory Fallback */}
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0 border border-[#D4AF37]/30"
                  />
                ) : (
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl shrink-0 border border-[#D4AF37]/40 bg-[#181412] flex flex-col items-center justify-center text-center p-2"
                    aria-hidden="true"
                  >
                    <UtensilsCrossed className="w-5 h-5 text-[#D4AF37] mb-1" />
                    <span className="text-[9px] font-semibold tracking-widest uppercase text-[#F5D77F]/85 leading-tight">
                      Aurum Craft
                    </span>
                  </div>
                )}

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

                    <span className="font-display text-base sm:text-lg font-bold text-[#9E7B1E] shrink-0 text-right">
                      {item.priceLabel ?? `₹${item.price}`}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs sm:text-sm text-[#181412]/75 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#9E7B1E]/80">
                    {item.category}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
