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
        <img src="/images/instagram-icon.png" alt="Instagram" className="floating-social-img floating-social-img--insta" />
      </a>

      <a
        href="https://wa.me/917025100020"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-social-btn floating-social-btn--whatsapp"
        aria-label="Chat with TR Associates on WhatsApp"
        title="WhatsApp +91 7025100020"
      >
        <img src="/images/whatsapp-icon.png" alt="WhatsApp" className="floating-social-img floating-social-img--whatsapp" />
      </a>
    </div>
  );
}
