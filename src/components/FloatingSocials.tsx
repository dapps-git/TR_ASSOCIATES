import React from "react";

export function FloatingSocials() {
  return (
    <div className="floating-socials" aria-label="Direct social contact">
      <a
        href="https://www.instagram.com/associates.tr/"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-social-btn floating-social-btn--insta"
        aria-label="Follow TR Associates on Instagram"
        title="Instagram @associates.tr"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </svg>
      </a>

      <a
        href="https://wa.me/917025100020"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-social-btn floating-social-btn--whatsapp"
        aria-label="Chat with TR Associates on WhatsApp"
        title="WhatsApp +91 7025100020"
      >
        <img src="/images/whatsapp-icon.jpg" alt="WhatsApp" className="floating-whatsapp-img" />
      </a>
    </div>
  );
}

