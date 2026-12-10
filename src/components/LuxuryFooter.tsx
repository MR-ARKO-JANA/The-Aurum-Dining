import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, Navigation } from 'lucide-react';
import { AurumEmblem } from './AurumEmblem';
import { CONTACT } from '../data/showcaseData';

export const LuxuryFooter: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative z-50 -mt-6 rounded-t-[24px] md:rounded-t-[32px] bg-[#0D0B0A] text-[#F9F4EB] border-t border-[#D4AF37]/30 pt-16 pb-24 sm:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/20">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <AurumEmblem className="w-14 h-14" />
              <div>
                <h2 className="font-display text-2xl font-semibold gold-gradient-text tracking-wide">
                  THE AURUM DINING
                </h2>
                <p className="text-xs tracking-[0.24em] uppercase text-[#F9F4EB]/70">
                  by The Lay Lawn
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F9F4EB]/75 leading-relaxed max-w-md">
              An Experience in Elegance &amp; Hospitality. Fine dining restaurant and bespoke
              caterers serving Royal Bengali, Mughlai, Oriental, and Wood-Fired Continental
              cuisine in New Town Action Area II, Kolkata.
            </p>
          </div>

          {/* Direct Contact & Directions */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Visit &amp; Connect
            </h3>
            <div className="space-y-3 text-sm text-[#F9F4EB]/85">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>{CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{CONTACT.hours}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={CONTACT.telHref}
                  className="hover:text-[#F5D77F] transition-colors font-semibold"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Direct Concierge
            </h3>
            <a
              href={CONTACT.telHref}
              className="min-h-[44px] px-5 py-2.5 rounded-full gold-gradient-bg text-[#0D0B0A] text-xs font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call {CONTACT.phoneRaw}</span>
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#D4AF37]/50 text-[#F5D77F] text-xs font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-2 hover:bg-[#D4AF37]/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E07A2B]" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#D4AF37]/30 text-[#F9F4EB]/85 text-xs font-medium tracking-wider uppercase inline-flex items-center justify-center gap-2 hover:border-[#D4AF37] transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#D4AF37]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F9F4EB]/55">
          <p>© {new Date().getFullYear()} The Aurum Dining by The Lay Lawn. All rights reserved.</p>
          <p>New Town Action Area II, Kolkata • Showcase Experience</p>
        </div>
      </div>
    </footer>
  );
};
