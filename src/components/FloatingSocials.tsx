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
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.5 11.8C20.5 16.4 16.7 20.1 12.1 20.1C10.6 20.1 9.2 19.7 7.9 19L3.5 20.3L4.8 16C4 14.7 3.6 13.3 3.6 11.8C3.6 7.2 7.4 3.5 12 3.5C16.7 3.5 20.5 7.2 20.5 11.8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 8.9C9.2 8.5 9 8.5 8.8 8.5H8.3C8.1 8.5 7.8 8.6 7.5 8.9C7.3 9.2 6.6 9.8 6.6 11.1C6.6 12.4 7.5 13.6 7.7 13.8C7.8 14 9.5 16.7 12.2 17.7C14.4 18.6 14.9 18.4 15.4 18.4C15.9 18.3 17 17.7 17.2 17C17.4 16.3 17.4 15.8 17.4 15.7C17.3 15.6 17.1 15.5 16.8 15.3C16.5 15.1 15.1 14.4 14.8 14.3C14.6 14.2 14.4 14.2 14.2 14.5C14 14.8 13.5 15.4 13.4 15.5C13.2 15.7 13.1 15.7 12.8 15.6C12.5 15.4 11.6 15.1 10.6 14.2C9.8 13.5 9.2 12.6 9.1 12.3C8.9 12 9.1 11.8 9.2 11.7C9.4 11.5 9.5 11.3 9.7 11.1C9.8 10.9 9.9 10.8 10 10.6C10.1 10.4 10 10.2 9.9 10C9.8 9.8 9.5 9.1 9.4 8.9Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}

