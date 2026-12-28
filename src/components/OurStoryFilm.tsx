import React, { useState } from 'react';
import { Film, Phone, ArrowDown } from 'lucide-react';
import { CONTACT } from '../data/showcaseData';

export const OurStoryFilm: React.FC = () => {
  const [activeReel, setActiveReel] = useState<'cooking' | 'plating'>('cooking');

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

          {/* Cooking Film Column (6 cols on 12-col grid, sticky on desktop) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#0D0B0A] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="aspect-video w-full relative">
                <video
                  key={activeReel}
                  src={activeReel === 'cooking' ? '/media/cooking.mp4' : '/media/plating.mp4'}
                  poster={
                    activeReel === 'cooking'
                      ? '/media/hero-ambience-2.png'
                      : '/media/chef-plating.jpg'
                  }
                  autoPlay
                  playsInline
                  loop
                  muted
                  className="w-full h-full object-cover"
                />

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
          </div>
        </div>
      </div>
    </section>
  );
};
