import React from "react";

/**
 * Injects mobile responsive CSS directly into the DOM via a <style> tag.
 * This bypasses any CSS build pipeline issues (Tailwind v4 layers, @import resolution, etc.)
 * that were preventing the styles from being applied in production builds.
 */
export function MobileStyles() {
  return (
    <style>{`
@media (max-width: 768px) {

  /* ============================================
     HERO SECTION
     ============================================ */
  .mobile-hero {
    overflow: hidden !important;
  }

  .mobile-hero * {
    max-width: 100% !important;
    box-sizing: border-box !important;
  }

  .mobile-hero > div {
    height: auto !important;
    min-height: 100svh !important;
    overflow: hidden !important;
    max-width: 100vw !important;
  }

  .mobile-hero > div > div:last-child {
    position: relative !important;
    height: auto !important;
    min-height: calc(100svh - 64px) !important;
    left: auto !important;
    top: auto !important;
    translate: none !important;
    transform: none !important;
    width: 100% !important;
    padding: 24px 20px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .mobile-hero > div > div:last-child > div {
    flex: none !important;
    min-height: auto !important;
    padding: 0 !important;
    width: 100% !important;
    align-items: center !important;
    gap: 0 !important;
  }

  .mobile-hero > div > div:last-child > div > div:first-child {
    flex: none !important;
    min-height: auto !important;
    width: 100% !important;
    align-items: center !important;
    gap: 12px !important;
  }

  .mobile-hero > div > div:last-child > div > div:first-child > div:first-child {
    display: none !important;
  }

  .mobile-hero > div > div:last-child > div > div:first-child > div:nth-child(2) {
    flex: none !important;
    min-height: auto !important;
    padding: 0 !important;
    width: 100% !important;
    align-items: center !important;
  }

  .mobile-hero > div > div:last-child > div > div:first-child > div:nth-child(3) {
    display: none !important;
  }

  .mobile-hero > div > div:last-child > div > div:last-child {
    display: none !important;
  }

  .mobile-hero [data-name="Card"] {
    width: 100% !important;
    overflow: visible !important;
    padding: clamp(12px, 4vw, 24px) !important;
  }

  .mobile-hero .overflow-clip:not([data-name="Background"]) {
    overflow: visible !important;
  }

  .mobile-hero [data-name="Background"] {
    overflow: hidden !important;
    max-width: none !important;
  }

  .mobile-hero [data-name="Background"] img {
    max-width: none !important;
  }

  .mobile-hero .size-full:not([data-name="Background"]) {
    height: auto !important;
  }

  .mobile-hero .font-black {
    font-size: clamp(26px, 7.5vw, 38px) !important;
    letter-spacing: clamp(1px, 0.4vw, 2px) !important;
    text-align: center !important;
    white-space: normal !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
    align-items: center !important;
    width: 100% !important;
  }

  .mobile-hero .font-black p {
    text-align: center !important;
    width: 100% !important;
  }

  .mobile-hero .font-black ~ [data-name="Card"] p {
    text-align: center !important;
    white-space: normal !important;
    overflow-wrap: break-word !important;
    font-size: clamp(13px, 3.8vw, 16px) !important;
  }

  .mobile-hero .items-start {
    align-items: center !important;
  }

  .mobile-hero .shrink-0 {
    flex-shrink: 1 !important;
  }

  /* ============================================
     PROCESS SECTION
     ============================================ */

  .mobile-process > div {
    width: 100% !important;
    height: auto !important;
    min-height: auto !important;
  }

  .mobile-process > div > div {
    flex-direction: column !important;
    overflow: visible !important;
    height: auto !important;
    width: 100% !important;
  }

  .mobile-process > div > div > div {
    height: auto !important;
    width: 100% !important;
  }

  .mobile-process [data-name="Background"] {
    position: absolute !important;
    inset: 0 !important;
    height: 100% !important;
    width: 100% !important;
    overflow: hidden !important;
  }

  .mobile-process [data-name="Background"] img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }

  .mobile-process .size-full:not([data-name="Background"]) {
    height: auto !important;
    width: 100% !important;
  }

  .mobile-process .flex.flex-col.items-start.justify-between {
    display: none !important;
  }

  .mobile-process .h-full {
    height: auto !important;
  }

  .mobile-process [class*="flex-[1_0_0]"] {
    flex: none !important;
    min-height: auto !important;
  }

  .mobile-process [class*="min-h-px"] {
    min-height: auto !important;
  }

  .mobile-process [class*="h-[772px]"] {
    height: auto !important;
  }

  .mobile-process [class*="w-[408px]"] {
    width: 100% !important;
  }

  .mobile-process [class*="px-[56px]"] {
    padding-left: 20px !important;
    padding-right: 20px !important;
  }

  .mobile-process [class*="py-[64px]"] {
    padding-top: 32px !important;
    padding-bottom: 32px !important;
  }

  .mobile-process [class*="gap-[32px]"] {
    flex-direction: column !important;
  }

  .mobile-process [class*="gap-[24px]"] {
    flex-direction: column !important;
    align-items: stretch !important;
    height: auto !important;
  }

  .mobile-process [data-name^="Card"] {
    height: auto !important;
    width: 100% !important;
    overflow: visible !important;
  }

  .mobile-process [data-name="Imagenes de careds"] {
    width: 100% !important;
    height: 220px !important;
    overflow: hidden !important;
  }

  .mobile-process [class*="h-[412px]"] {
    height: 220px !important;
  }

  .mobile-process [data-name="Imagenes de careds"] > div:first-child {
    width: 100% !important;
    height: 100% !important;
    left: 0 !important;
    top: 0 !important;
    translate: none !important;
    transform: none !important;
  }

  .mobile-process [class*="p-[32px]"] {
    padding: 20px !important;
  }

  /* ============================================
     SERVICES SECTION
     ============================================ */

  .mobile-services > div {
    width: 100% !important;
    height: auto !important;
    min-height: auto !important;
  }

  .mobile-services > div > div {
    flex-direction: column !important;
    overflow: visible !important;
    height: auto !important;
    width: 100% !important;
  }

  .mobile-services > div > div > div {
    height: auto !important;
    width: 100% !important;
  }

  .mobile-services [data-name="Background"] {
    position: absolute !important;
    inset: 0 !important;
    height: 100% !important;
    width: 100% !important;
    overflow: hidden !important;
  }

  .mobile-services [data-name="Background"] img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }

  .mobile-services .size-full:not([data-name="Background"]) {
    height: auto !important;
    width: 100% !important;
  }

  .mobile-services .flex.flex-col.items-start.justify-between {
    display: none !important;
  }

  .mobile-services .h-full {
    height: auto !important;
  }

  .mobile-services [class*="flex-[1_0_0]"] {
    flex: none !important;
    min-height: auto !important;
  }

  .mobile-services [class*="min-h-px"] {
    min-height: auto !important;
  }

  .mobile-services [class*="w-[1280px]"] {
    width: 100% !important;
  }

  .mobile-services [class*="px-[56px]"] {
    padding-left: 20px !important;
    padding-right: 20px !important;
  }

  .mobile-services [class*="py-[64px]"] {
    padding-top: 32px !important;
    padding-bottom: 32px !important;
  }

  .mobile-services [class*="gap-[32px]"] {
    flex-direction: column !important;
  }

  .mobile-services [class*="gap-[16px]"] {
    flex-direction: column !important;
  }

  .mobile-services [data-name="Card"] {
    width: 100% !important;
    flex: none !important;
    min-width: 0 !important;
    min-height: auto !important;
    height: auto !important;
  }

  .mobile-services [data-name="Card"] > div {
    overflow: hidden !important;
    height: auto !important;
  }

  .mobile-services [class*="text-[32px]"] {
    font-size: 20px !important;
    letter-spacing: 1px !important;
  }

  .mobile-services [class*="p-[32px]"] {
    padding: 20px !important;
  }

  /* ============================================
     CONTACT SECTION
     ============================================ */

  /* NUCLEAR: constrain ALL contact-info children to parent width */
  .contact-info-wrapper * {
    max-width: 100% !important;
    box-sizing: border-box !important;
  }

  .contact-info-wrapper {
    overflow: hidden !important;
  }

  .contact-info-wrapper .h-full {
    height: auto !important;
  }

  .contact-info-wrapper [class*="flex-[1_0_0]"] {
    flex: none !important;
    min-height: auto !important;
    width: 100% !important;
  }

  .contact-info-wrapper [class*="min-h-px"] {
    min-height: auto !important;
  }

  .contact-info-wrapper .size-full {
    height: auto !important;
    width: 100% !important;
  }

  .contact-info-wrapper .overflow-clip {
    overflow: visible !important;
  }

  .contact-info-wrapper [class*="w-[622px]"] {
    width: 100% !important;
  }

  .contact-info-wrapper [class*="text-[32px]"] {
    font-size: 22px !important;
    letter-spacing: 1px !important;
    white-space: normal !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
  }

  .contact-info-wrapper [class*="text-[20px]"] {
    font-size: 16px !important;
    white-space: normal !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
  }

  .contact-info-wrapper p {
    white-space: normal !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
  }

  .contact-info-wrapper [class*="p-[32px]"] {
    padding: 20px !important;
  }

  .contact-info-wrapper [class*="gap-[32px]"].items-start {
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Ensure shrink-0 elements can shrink in contact */
  .contact-info-wrapper .shrink-0 {
    flex-shrink: 1 !important;
  }

  /* Force all widths to fit container */
  .contact-info-wrapper [class*="w-["] {
    width: 100% !important;
  }

  /* Contact cards: force full width and stretch alignment */
  .contact-info-wrapper [data-name="Card"] {
    width: 100% !important;
    flex-shrink: 1 !important;
    max-width: 100% !important;
  }

  .contact-info-wrapper [class*="items-end"] {
    align-items: stretch !important;
  }

  /* Frame79 direct children need full width */
  .contact-info-wrapper > div {
    width: 100% !important;
  }

  .contact-info-wrapper > div > div {
    width: 100% !important;
  }

  /* Deep override: every nested div in contact-info must be full width */
  .contact-info-wrapper div {
    width: 100% !important;
  }

  /* Except icons and small elements */
  .contact-info-wrapper [class*="size-["] {
    width: auto !important;
  }

  .contact-info-wrapper svg {
    width: auto !important;
  }

  /* --- CTA Buttons (WHATSAPP / ENVIAR EMAIL) --- */
  /* Frame81: buttons row → stack vertically */
  .contact-info-wrapper [class*="gap-[32px]"][class*="items-start"][class*="w-full"] {
    flex-direction: column !important;
    gap: 12px !important;
  }

  /* Boton CTA Nav: pill buttons must not break text */
  .contact-info-wrapper [data-name="Boton CTA Nav"],
  .mobile-contact [data-name="Boton CTA Nav"] {
    width: 100% !important;
    min-width: fit-content !important;
    flex: none !important;
  }

  /* Button text: NEVER wrap */
  .contact-info-wrapper [data-name="Boton CTA Nav"] p,
  .mobile-contact [data-name="Boton CTA Nav"] p {
    white-space: nowrap !important;
    word-break: normal !important;
    overflow-wrap: normal !important;
    font-size: clamp(12px, 3.5vw, 16px) !important;
  }

  /* Button inner padding: reduce on very small screens */
  .contact-info-wrapper [data-name="Boton CTA Nav"] [class*="px-[32px]"],
  .mobile-contact [data-name="Boton CTA Nav"] [class*="px-[32px]"] {
    padding-left: 16px !important;
    padding-right: 16px !important;
  }

  /* Also handle the form submit button (Boton CTA) */
  .mobile-contact [data-name="Boton CTA"] p {
    white-space: nowrap !important;
    word-break: normal !important;
  }

  /* ============================================
     FOOTER SECTION
     ============================================ */

  .mobile-footer > div {
    height: auto !important;
    min-height: 180px !important;
    overflow: hidden !important;
  }

  .mobile-footer > div > div {
    height: auto !important;
    min-height: 180px !important;
  }

  .mobile-footer > div > div > div {
    height: auto !important;
    min-height: 180px !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }

  .mobile-footer .overflow-clip {
    overflow: hidden !important;
  }

  .mobile-footer [class*="w-[1440px]"] {
    width: 100% !important;
    height: 120px !important;
  }

  .mobile-footer [class*="w-[1345px]"] {
    width: 100% !important;
    translate: none !important;
  }

  .mobile-footer [class*="h-[351px]"] {
    height: 80px !important;
  }

  .mobile-footer [class*="h-[425px]"]:not(.mobile-footer > div) {
    height: 120px !important;
  }

  .mobile-footer [data-name="Head"] {
    position: relative !important;
    width: 100% !important;
    height: 64px !important;
    padding: 0 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  .mobile-footer [data-name="Head"] > div:first-child {
    width: auto !important;
    height: 64px !important;
    position: relative !important;
    display: flex !important;
    align-items: center !important;
  }

  .mobile-footer [data-name="Head"] > div:first-child > div:first-child {
    display: none !important;
  }

  .mobile-footer [data-name="Head"] > div:first-child > div:last-child {
    position: relative !important;
    left: 0 !important;
    top: 0 !important;
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
  }

  .mobile-footer [data-name="Head"] > div:last-child {
    gap: 16px !important;
  }

  .mobile-footer [data-name="Group"] {
    flex-shrink: 0 !important;
  }

  .mobile-footer [data-name="eva:email-outline"] {
    width: 32px !important;
    height: 32px !important;
    flex-shrink: 0 !important;
  }

  .mobile-footer [data-name="akar-icons:whatsapp-fill"] {
    width: 32px !important;
    height: 32px !important;
    flex-shrink: 0 !important;
  }
}
`}</style>
  );
}