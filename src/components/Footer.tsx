import React from 'react';

const PHONE_DISPLAY = '+91 93912 16686';
const PHONE_TEL = '+919391216686';
// Optional public contact email, set VITE_CONTACT_EMAIL in Vercel to show it in the footer.
const CONTACT_EMAIL: string = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '';

const linkClass =
  'text-[#9CAFA0] hover:text-[#84CC16] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84CC16] rounded';

export const Footer: React.FC = () => (
  <footer className="relative z-10 mt-10 border-t-2 border-[#1E2E21] bg-[#111A13]/80 px-4 pt-6 pb-28 lg:pb-8 text-xs text-[#9CAFA0]">
    <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <a href="/" className="font-['Space_Grotesk',sans-serif] text-lg font-extrabold text-[#F1F5F2] lowercase w-fit">
          farmin
        </a>
        <span>&copy; {new Date().getFullYear()} farmin. All rights reserved.</span>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
        <a href="/terms" className={linkClass}>Terms &amp; Conditions</a>
        <a href="/privacy" className={linkClass}>Privacy Policy</a>
        <a href={`tel:${PHONE_TEL}`} className={linkClass}>Call {PHONE_DISPLAY}</a>
        <a href={`https://wa.me/${PHONE_TEL.slice(1)}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
          WhatsApp
        </a>
        {CONTACT_EMAIL && (
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>
        )}
      </nav>
    </div>
  </footer>
);
