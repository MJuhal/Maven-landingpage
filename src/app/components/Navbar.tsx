import React, { useState, useEffect, useRef } from "react";
import svgPaths from "../../imports/svg-5e7tg9ci33";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function Group387() {
  return (
    <div className="h-[41px] relative shrink-0 w-[41.163px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.1631 40.9999">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.pc37a300} fill="var(--fill-0, #5C2B97)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1cf3c500} fill="var(--fill-0, #5C2B97)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p2b549b00} fill="var(--fill-0, #6F2DBD)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p361a1a80} fill="var(--fill-0, #6F2DBD)" fillRule="evenodd" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 text-center text-white">
      <div className="flex flex-col font-['Righteous:Regular',sans-serif] h-[26px] justify-center not-italic relative shrink-0 text-[28px] tracking-[1.4px] w-[100px]">
        <p className="leading-[1.5] whitespace-pre-wrap">MAVEN</p>
      </div>
      <div className="flex flex-col font-['Red_Hat_Mono:Light',sans-serif] font-light h-[7px] justify-center relative shrink-0 text-[8px] tracking-[0.4px] w-[99px]">
        <p className="leading-[1.5] whitespace-pre-wrap">PRODUCTOS DIGITALES</p>
      </div>
    </div>
  );
}

function Frame102() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <Frame6 />
    </div>
  );
}

const NAV_SECTIONS = [
  { id: "proceso", label: "PROCESO" },
  { id: "servicios", label: "SERVICIOS" },
] as const;

const MOBILE_NAV_SECTIONS = [
  { id: "proceso", label: "PROCESO" },
  { id: "servicios", label: "SERVICIOS" },
] as const;

function NavLinks({ activeSection, onClickSection }: { activeSection: string | null; onClickSection: (id: string) => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] h-[80px] items-center min-h-px min-w-px relative">
      {NAV_SECTIONS.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(e) => {
            e.preventDefault();
            onClickSection(id);
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          }}
          className="content-stretch flex h-full items-center overflow-clip px-[32px] py-[8px] relative shrink-0 hover:opacity-80 transition-colors no-underline"
          data-name="Botones"
        >
          <p
            className={`font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] tracking-[0.8px] transition-colors duration-300 ${
              activeSection === id ? "text-[#63cc63]" : "text-[#efefef]"
            }`}
          >
            {label}
          </p>
        </a>
      ))}
    </div>
  );
}

function ArrowRight3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="arrow_right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow_right">
          <mask height="24" id="mask0_1_2965" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_2965)">
            <path d="M10 17V7L15 12L10 17Z" fill="var(--fill-0, #100C17)" id="arrow_right_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function MobileMenu({ isOpen, onClose, activeSection, onClickSection }: {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string | null;
  onClickSection: (id: string) => void;
}) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] md:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      {/* Menu panel */}
      <motion.div
        ref={menuRef}
        className="absolute top-0 right-0 w-[280px] h-full bg-[#16101d] border-l border-[rgba(255,255,255,0.08)] shadow-[-4px_0_20px_rgba(0,0,0,0.5)]"
        initial={{ x: 280 }}
        animate={{ x: 0 }}
        exit={{ x: 280 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        {/* Close button */}
        <div className="flex justify-end p-5">
          <button onClick={onClose} className="text-[#fbfbfb] p-2 hover:text-[#63cc63] transition-colors">
            <X size={28} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col px-6 gap-2">
          {MOBILE_NAV_SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                onClickSection(id);
                onClose();
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="no-underline py-4 border-b border-[rgba(255,255,255,0.06)] transition-colors"
            >
              <p
                className={`font-['Montserrat:SemiBold',sans-serif] text-[15px] tracking-[1.2px] leading-[1.5] transition-colors duration-300 ${
                  activeSection === id ? "text-[#63cc63]" : "text-[#efefef]"
                }`}
              >
                {label}
              </p>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="px-6 mt-8">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-[#fbfbfb] flex gap-[10px] items-center justify-center px-[24px] py-[14px] rounded-[70px] hover:opacity-90 transition-opacity no-underline w-full"
          >
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic text-[#100c17] text-[15px] tracking-[0.8px]">HABLEMOS!</p>
            <ArrowRight3 />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection(null);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const triggerLine = window.scrollY + window.innerHeight * 0.35;

      // If the contact section is in view, reset all nav highlights
      const contactEl = document.getElementById("contacto");
      if (contactEl) {
        const contactTop = contactEl.getBoundingClientRect().top + window.scrollY;
        if (triggerLine >= contactTop) {
          setActiveSection(null);
          return;
        }
      }

      let current: string | null = null;
      for (const { id } of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + window.scrollY;
        if (triggerLine >= sectionTop) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 z-50 w-full pointer-events-none">
        {/* ===== DESKTOP NAVBAR ===== */}
        <div className="hidden md:flex bg-[#16101d] content-stretch h-[90px] items-center overflow-clip pointer-events-auto shadow-[0px_4px_4px_0px_rgba(0,0,0,0.15)] w-full" data-name="Head">
          {/* Dark logo section */}
          <div className="relative h-full shrink-0 flex items-center">
            <div className="absolute top-0 right-0 h-full w-[200vw] -translate-x-[calc(100%-100%)]" style={{ right: 0, left: '-100vw' }}>
              <div className="w-full h-full bg-black/35" />
            </div>
            <div className="relative cursor-pointer flex items-center gap-[16px] pl-[56px] pr-[80px] h-full" onClick={scrollToTop}>
              <Group387 />
              <Frame102 />
            </div>
          </div>

          {/* Centered content area */}
          <div className="flex-1 flex items-center justify-between pr-[56px]">
            <NavLinks activeSection={activeSection} onClickSection={setActiveSection} />
            <a href="#contacto" className="bg-[#fbfbfb] content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[16px] relative rounded-[70px] shrink-0 hover:opacity-90 transition-opacity no-underline" data-name="Boton CTA Nav">
              <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#100c17] text-[16px] tracking-[0.8px]">HABLEMOS!</p>
              <ArrowRight3 />
            </a>
          </div>
        </div>

        {/* ===== MOBILE NAVBAR ===== */}
        <div className="flex md:hidden bg-[#16101d] h-[64px] items-center justify-between pointer-events-auto shadow-[0px_4px_4px_0px_rgba(0,0,0,0.15)] w-full px-5">
          {/* Left-aligned logo */}
          <div className="cursor-pointer flex items-center gap-[10px]" onClick={scrollToTop}>
            <div className="h-[32px] relative shrink-0 w-[32.16px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.1631 40.9999">
                <g>
                  <path clipRule="evenodd" d={svgPaths.pc37a300} fill="var(--fill-0, #5C2B97)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p1cf3c500} fill="var(--fill-0, #5C2B97)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p2b549b00} fill="var(--fill-0, #6F2DBD)" fillRule="evenodd" />
                  <path clipRule="evenodd" d={svgPaths.p361a1a80} fill="var(--fill-0, #6F2DBD)" fillRule="evenodd" />
                </g>
              </svg>
            </div>
            <div className="flex flex-col gap-[2px] text-center text-white leading-[0]">
              <p className="font-['Righteous:Regular',sans-serif] text-[22px] tracking-[1px] leading-[1.3]">MAVEN</p>
              <p className="font-['Red_Hat_Mono:Light',sans-serif] font-light text-[6px] tracking-[0.3px] leading-[1.3]">PRODUCTOS DIGITALES</p>
            </div>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-[#fbfbfb] p-2 hover:text-[#63cc63] transition-colors"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
            activeSection={activeSection}
            onClickSection={setActiveSection}
          />
        )}
      </AnimatePresence>
    </>
  );
}