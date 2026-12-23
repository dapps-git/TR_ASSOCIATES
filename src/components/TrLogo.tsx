import React from "react";

interface TrLogoProps {
  className?: string;
  withWhiteBg?: boolean;
}

export function TrLogo({ className = "brand-logo", withWhiteBg = false }: TrLogoProps) {
  return (
    <span className={`brand-logo-wrap ${withWhiteBg ? "brand-logo-wrap--footer" : ""}`}>
      <img
        src="/images/tr-logo.png"
        alt="TR Associates Logo"
        className={className}
      />
    </span>
  );
}
