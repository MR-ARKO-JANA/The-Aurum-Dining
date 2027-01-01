import React, { useState } from 'react';
import { Film, Phone, ArrowDown, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT } from '../data/showcaseData';

interface GuestReview {
  id: string;
  author: string;
  badge: string;
  outlet: string;
  timeAgo: string;
  quote: string;
  scores?: string;
  photo?: string;
}

const CURATED_REVIEWS: GuestReview[] = [
  {
    id: 'aurum-1',
    author: 'Verified Guest',
    badge: 'Dine in • Dinner',
    outlet: 'The Aurum Dining • New Town',
    timeAgo: '1 week ago',
    quote:
      'A Truly Luxurious and Aesthetic Dining Experience in Kolkata! From the moment you step inside, you are welcomed by an exceptionally beautiful, sophisticated ambience. An ideal destination for family dinners, romantic dates, and special celebrations.',
    scores: 'Food 5/5 • Service 5/5 • Atmosphere 5/5',
  },
  {
    id: 'aurum-2',
    author: 'Verified Guest',
    badge: 'Lounge & Cocktails',
    outlet: 'The Aurum Dining • Near CC2',
    timeAgo: '1 week ago',
    quote:
      'Great food and the ambience is top notch and insta-worthy. Best lounge to visit near CC2.',
    scores: 'Food 5/5 • Service 5/5 • Atmosphere 5/5',
    photo: '/media/review-cocktail.jpg',
  },
  {
    id: 'kabuli-1',
    author: 'Priya Dey',
    badge: 'Google Review',
    outlet: 'Kabuli Darbar • Kanchrapara',
    timeAgo: '4 months ago',
    quote:
      'Definitely one of the best places for biryani and kebabs in the area! The biryani is incredibly flavorful with perfectly cooked rice and tender meat. Soft, smoky kebabs, generous portions, and friendly service make every visit worthwhile.',
    scores: 'Food 5/5 • Service 5/5 • Atmosphere 5/5',
  },
  {
    id: 'laylawn-1',
    author: 'Sreejita Ghosh',
    badge: 'Celebration • Dine in',
    outlet: 'The Lay Lawn • Kanchrapara',
    timeAgo: '9 months ago',
    quote:
      'The food was delicious, the service was quick and the staff were very polite and friendly. The ambience in one word just awesome—clean and comfortable. Loved my visit and would love to come here again!',
    scores: 'Food 5/5 • Service 5/5 • Atmosphere 5/5',
    photo: '/media/review-celebration.jpg',
  },
  {
    id: 'aurum-3',
    author: 'Verified Guest',
    badge: 'Dine in • ₹1,200–1,400',
    outlet: 'The Aurum Dining • New Town',
    timeAgo: '1 week ago',
    quote:
      'A truly beautiful place with a calm and peaceful ambience. The atmosphere is warm, elegant, and welcoming, making it perfect for a relaxing dining experience. Definitely a place worth visiting!',
    scores: 'Food 5/5 • Service 5/5 • Atmosphere 5/5',
  },
  {
    id: 'aurum-4',
    author: 'Verified Guest',
    badge: 'Dine in • Chef Special',
    outlet: 'The Aurum Dining • New Town',
    timeAgo: '2 weeks ago',
    quote:
      'Best restaurant in Newtown. The food was delicious, ambience was lovely, great atmosphere—must try dessert!',
    scores: 'Food 5/5 • Service 5/5 • Atmosphere 5/5',
    photo: '/media/review-dish.jpg',
  },
  {
    id: 'laylawn-2',
    author: 'Arkaprabha Basu',
    badge: 'Local Guide • 51 reviews',
    outlet: 'The Lay Lawn • Kanchrapara',
    timeAgo: '6 months ago',
    quote:
      'The restaurant was calm, cozy with a nice paradise tree theme, and the instrumental melody made the best of our time. The food was great, and the service was the finest. Recommended: Butter Chicken & Butter Naan.',
    scores: '5.0 ★ • Lunch Experience',
  },
];

export const OurStoryFilm: React.FC = () => {
  const [activeReel, setActiveReel] = useState<'cooking' | 'plating'>('cooking');
  const [reviewIndex, setReviewIndex] = useState(0);

  const activeReview = CURATED_REVIEWS[reviewIndex];

  const prevReview = () =>
    setReviewIndex((prev) => (prev - 1 + CURATED_REVIEWS.length) % CURATED_REVIEWS.length);
  const nextReview = () =>
    setReviewIndex((prev) => (prev + 1) % CURATED_REVIEWS.length);

  return (
    <section
      id="our-story"
      className="relative z-20 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#181412] border-t border-[#D4AF37]/30 py-16 sm:py-24 shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Story Column (6 cols on 12-col grid) */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#D4AF37]">
              Our Story • Inside The Kitchen
            </p>
            <h2
              className="font-display font-semibold text-[#F9F4EB] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.75rem)' }}
            >
              Our Journey –{' '}
              <span className="italic gold-gradient-text">
                From a Dream to a Dining Experience
              </span>
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#F5D77F] tracking-wide">
              A Journey Built on Passion, Quality &amp; the Art of Hospitality
            </p>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#F9F4EB]/80 leading-relaxed">
              <p>
                Every great journey begins with a vision. Ours began with a simple yet
                powerful belief: People deserve great food, exceptional hospitality and
                beautiful dining experiences, no matter where they live.
              </p>
              <p>
                Our journey started with{' '}
                <strong className="text-[#F5D77F] font-medium">The Lay Lawn</strong>, with
                a dream to bring quality dining, memorable celebrations and warm hospitality
                to a small town. We wanted to prove that world-class food and a wonderful
                ambience should not be limited to big cities. Every guest deserves an
                experience that makes them feel special.
              </p>
              <p>
                With the love and trust of our guests, our vision continued to grow. This
                gave birth to{' '}
                <strong className="text-[#F5D77F] font-medium">Kabuli Darbar</strong>, a
                celebration of rich flavours, culinary traditions and the distinctive charm
                of Afghani-inspired cuisine. It was another step forward in our commitment
                to exploring food, creating identities and offering something unique to our
                customers.
              </p>
              <p>
                And then came{' '}
                <strong className="text-[#F5D77F] font-medium">THE AURUM Dining</strong> –
                a new chapter, a bigger vision and a more refined expression of everything
                we believe in.
              </p>
              <p>
                With <strong className="text-[#F5D77F] font-medium">THE AURUM</strong>, we
                wanted to go beyond just serving food. We envisioned a place where beautiful
                interiors meet exceptional flavours, where celebrations become memories,
                where friends and families come together, and where every visit feels like
                an experience worth remembering.
              </p>
              <p>
                From the humble beginnings of{' '}
                <strong className="text-[#F5D77F] font-medium">The Lay Lawn</strong> to
                the distinctive identity of{' '}
                <strong className="text-[#F5D77F] font-medium">Kabuli Darbar</strong> and
                the sophisticated dining experience of{' '}
                <strong className="text-[#F5D77F] font-medium">THE AURUM</strong>, our
                journey has always been guided by the same philosophy:
              </p>
              <blockquote className="border-l-2 border-[#D4AF37] pl-4 py-1 italic text-[#F5D77F] font-display text-base sm:text-lg">
                We don’t just believe in serving food. We believe in creating experiences.
              </blockquote>
              <p>
                Our journey is still unfolding, and our ambition remains stronger than ever
                – to raise the standards of dining, hospitality and culinary experiences,
                bringing the finest to every town and every city we become a part of.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0D0B0A]/60 p-5 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#F5D77F]">
                Our Promise
              </h3>
              <ul className="space-y-1.5 text-sm text-[#F9F4EB]/85">
                <li>To serve with passion.</li>
                <li>To welcome with warmth.</li>
                <li>To create with imagination.</li>
                <li>And to make every guest feel at home.</li>
              </ul>
              <p className="pt-1 text-xs sm:text-sm font-medium tracking-wide text-[#D4AF37]">
                Three identities. One vision. An everlasting passion for hospitality.
              </p>
              <p className="text-sm italic text-[#F9F4EB]/75">
                The journey continues…
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT.telHref}
                className="min-h-[44px] px-5 py-2.5 rounded-full gold-gradient-bg text-[#0D0B0A] text-xs font-bold tracking-wider uppercase inline-flex items-center gap-2 hover:brightness-110 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {CONTACT.phoneRaw}</span>
              </a>
              <a
                href="#ambience"
                className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#D4AF37]/45 text-[#F5D77F] text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 hover:bg-[#D4AF37]/15 transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span>Explore Outlets</span>
              </a>
            </div>
          </div>

          {/* Right Column: Cooking Film + Curated Guest Reviews */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#0D0B0A] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="aspect-video w-full relative bg-[#0D0B0A]">
                {(
                  [
                    {
                      id: 'cooking' as const,
                      src: '/media/cooking.mp4',
                      poster: '/media/hero-ambience-2.jpg',
                    },
                    {
                      id: 'plating' as const,
                      src: '/media/plating.mp4',
                      poster: '/media/chef-plating.jpg',
                    },
                  ] as const
                ).map((reel) => {
                  const isActive = activeReel === reel.id;
                  return (
                    <video
                      key={reel.id}
                      ref={(el: HTMLVideoElement | null) => {
                        if (el) {
                          el.defaultMuted = true;
                          el.muted = true;
                          if (isActive) {
                            el.play().catch(() => {});
                          }
                        }
                      }}
                      src={reel.src}
                      poster={reel.poster}
                      autoPlay
                      playsInline
                      loop
                      muted
                      preload={reel.id === 'cooking' ? 'auto' : 'metadata'}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    />
                  );
                })}

                {/* Subtle luxury vignette (no play/pause buttons) */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0D0B0A]/60 via-transparent to-[#0D0B0A]/20" />
              </div>

              {/* Film Switcher Bar */}
              <div className="px-4 sm:px-5 py-3.5 bg-[#0D0B0A] border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#F9F4EB]/80">
                  <Film className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-medium">
                    {activeReel === 'cooking' ? 'Live Kitchen Craft' : 'Artisanal Plating'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveReel('cooking')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                      activeReel === 'cooking'
                        ? 'gold-gradient-bg text-[#0D0B0A]'
                        : 'border border-[#D4AF37]/30 text-[#F9F4EB]/75 hover:text-[#F5D77F]'
                    }`}
                  >
                    Cooking Film
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReel('plating')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                      activeReel === 'plating'
                        ? 'gold-gradient-bg text-[#0D0B0A]'
                        : 'border border-[#D4AF37]/30 text-[#F9F4EB]/75 hover:text-[#F5D77F]'
                    }`}
                  >
                    Plating Reel
                  </button>
                </div>
              </div>
            </div>

            {/* Guest Reviews Carousel */}
            <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#0D0B0A] shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Header + Arrow Controls */}
              <div className="px-5 py-4 border-b border-[#D4AF37]/20 flex items-center justify-between gap-3 bg-[#14100E]">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 text-[#D4AF37]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5D77F]">
                      5.0 Guest Voices
                    </span>
                  </div>
                  <p className="text-xs text-[#F9F4EB]/60 mt-0.5">
                    Real Google reviews across our 3 outlets
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-[#D4AF37]/80 mr-1 hidden sm:inline">
                    {String(reviewIndex + 1).padStart(2, '0')} /{' '}
                    {String(CURATED_REVIEWS.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={prevReview}
                    aria-label="Previous guest review"
                    className="min-h-[40px] min-w-[40px] rounded-full border border-[#D4AF37]/35 bg-[#181412] text-[#F5D77F] hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors inline-flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextReview}
                    aria-label="Next guest review"
                    className="min-h-[40px] min-w-[40px] rounded-full border border-[#D4AF37]/35 bg-[#181412] text-[#F5D77F] hover:bg-[#D4AF37] hover:text-[#0D0B0A] transition-colors inline-flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Active Review Card */}
              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReview.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_: unknown, info: { offset: { x: number } }) => {
                      if (info.offset.x < -50) nextReview();
                      else if (info.offset.x > 50) prevReview();
                    }}
                    className="cursor-grab active:cursor-grabbing space-y-4"
                  >
                    {/* Outlet & Time */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#181412] border border-[#D4AF37]/30 text-[11px] font-medium text-[#F5D77F]">
                        {activeReview.outlet}
                      </span>
                      <span className="text-[11px] text-[#F9F4EB]/50">
                        {activeReview.timeAgo}
                      </span>
                    </div>

                    {/* Content + Optional Cropped Guest Photo */}
                    <div
                      className={`grid gap-4 items-center ${
                        activeReview.photo ? 'grid-cols-1 sm:grid-cols-12' : 'grid-cols-1'
                      }`}
                    >
                      <div
                        className={
                          activeReview.photo ? 'sm:col-span-7 space-y-3' : 'space-y-3'
                        }
                      >
                        <Quote className="w-6 h-6 text-[#D4AF37]/50" />
                        <p className="text-sm sm:text-[15px] text-[#F9F4EB]/90 leading-relaxed italic">
                          “{activeReview.quote}”
                        </p>
                        {activeReview.scores && (
                          <p className="text-[11px] font-medium text-[#D4AF37] tracking-wide">
                            {activeReview.scores}
                          </p>
                        )}
                      </div>

                      {activeReview.photo && (
                        <div className="sm:col-span-5">
                          <div className="aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#181412]">
                            <img
                              src={activeReview.photo}
                              alt={`Guest dining photo at ${activeReview.outlet}`}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Author Footer */}
                    <div className="pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full gold-gradient-bg text-[#0D0B0A] font-display font-bold text-sm flex items-center justify-center shrink-0">
                          {activeReview.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#F9F4EB]">
                            {activeReview.author}
                          </p>
                          <p className="text-[11px] text-[#F9F4EB]/55">
                            {activeReview.badge}
                          </p>
                        </div>
                      </div>

                      {/* Dot Indicators */}
                      <div className="flex items-center gap-1.5">
                        {CURATED_REVIEWS.map((rev, idx) => (
                          <button
                            key={rev.id}
                            type="button"
                            onClick={() => setReviewIndex(idx)}
                            aria-label={`View review ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === reviewIndex
                                ? 'w-5 bg-[#D4AF37]'
                                : 'w-1.5 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
