import svgPaths from "./svg-5e7tg9ci33";
import imgImageBg11 from "figma:asset/ce4d78b75cd79185ad877fa712f3886d40f74d97.png";
import imgImageBg21 from "figma:asset/367a593d4ca55d8cbbe22e73204a127ffd4be93d.png";
import imgImageBg31 from "figma:asset/2a711b5a062e737fe7a78096f21e17715f9fdf78.png";
import imgImageBg41 from "figma:asset/d3efbf4e2ee9d0beebd549835ad4148ca699f6a0.png";
import { imgGroup } from "./svg-f8b8j";
import imgCard1 from "figma:asset/0834f46b6d7e1d55e9bab257b49f6afb75e9dfe4.png";
import imgCard2 from "figma:asset/6030980f887961216a428b0740acf70b8cb0b11a.png";
import imgCard3 from "figma:asset/0d8bcf7f26258165ff13083de8d8c5bff0e014ed.png";

function Background() {
  return (
    <div className="absolute inset-0 size-full mix-blend-lighten pointer-events-none z-0" data-name="Background">
       <img alt="" className="w-full h-full object-cover object-center" src={imgImageBg11} />
    </div>
  );
}

function Frame69() {
  return <div className="content-stretch flex flex-col items-end justify-center opacity-60 shrink-0 w-full" />;
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-col font-['Montserrat',sans-serif] font-black items-start leading-[1.5] not-italic relative shrink-0 text-[60px] tracking-[3px] w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#fbfbfb] w-full">DE UNA IDEA A</p>
      <p className="relative shrink-0 text-[#63cc63] w-full">PRODUCTO REAL</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame71 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px] w-full whitespace-pre-wrap">Tu proyecto está en buenas manos. Te acompañamos desde la idea inicial, el diseño y el desarrollo, hasta la puesta en producción.</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[723px]">
      <Frame17 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[rgba(10,6,18,0.55)] backdrop-blur-[12px] border border-[rgba(255,255,255,0.08)] relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0 w-full" data-name="Card">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame67 />
      <Card1 />
    </div>
  );
}

function Card() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip p-[32px] relative rounded-[16px] shrink-0 w-[807px]" data-name="Card">
      <Frame14 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px py-[32px] relative w-full">
      <Card />
    </div>
  );
}

function Mouse() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="mouse">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="mouse">
          <mask height="24" id="mask0_1_3310" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_3310)">
            <path d={svgPaths.pc805870} fill="var(--fill-0, #FBFBFB)" id="mouse_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Mouse />
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] text-center tracking-[0.8px]">SCROLLEAR PARA NAVEGAR</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col h-[24px] items-center justify-between relative shrink-0 w-full">
      <Frame68 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[307px]">
      <Frame18 />
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-[rgba(10,6,18,0.55)] backdrop-blur-[12px] border border-[rgba(255,255,255,0.08)] content-stretch flex flex-col items-start overflow-clip p-[32px] relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0" data-name="Card">
      <Frame16 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <Card2 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center opacity-45 relative shrink-0 w-full">
      <Frame41 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px relative w-full">
      <Frame69 />
      <Frame70 />
      <Frame72 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end px-[30px] relative w-full">
          <div className="flex h-[47.305px] items-center justify-center relative shrink-0 w-[40.807px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="flex-none rotate-[-126.48deg]">
              <div className="h-[16px] relative w-[47px]">
                <div className="absolute inset-[-4.08%_-2.13%_-22.54%_-1.61%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.7574 20.2587">
                    <path d={svgPaths.p9ae580} fill="var(--stroke-0, #63CC63)" id="Arrow 1" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[0] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] text-right tracking-[0.8px] w-[283px] whitespace-pre-wrap">
        <span className="font-['Montserrat:Bold',sans-serif] leading-[1.5]">{`Organicemos una meet `}</span>
        <span className="leading-[1.5]">
          <br aria-hidden="true" />
          para hablar de tus ideas y comencemos a crear juntos.
        </span>
      </p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-end justify-center right-0 top-[34px] w-full">
      <Frame42 />
      <Frame20 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-h-px min-w-px py-[40px] relative w-full">
      <Frame40 />
      <Frame19 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute content-stretch flex flex-col h-[897px] items-start justify-center left-1/2 -translate-x-1/2 px-[56px] top-[3px] w-full">
      <Frame39 />
    </div>
  );
}

export function Frame() {
  return (
    <div className="bg-[#100c17] h-[900px] overflow-clip relative shrink-0 w-full">
      <Background />
      <Frame31 />
    </div>
  );
}

function Background1() {
  return (
    <div className="absolute inset-0 size-full mix-blend-lighten overflow-clip z-0" data-name="Background">
       <img alt="" className="w-full h-full object-cover object-center" src={imgImageBg21} />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[3.03%_24.28%_4.62%_24.28%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.3443 30.475">
        <g id="Group">
          <path d={svgPaths.p107d4080} fill="var(--fill-0, #63CC63)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p2db7a600} fill="var(--fill-0, #63CC63)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function GgScrollV() {
  return (
    <div className="h-[33px] overflow-clip relative shrink-0 w-[24px]" data-name="gg:scroll-v">
      <Group />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0">
      <div className="flex h-[228px] items-center justify-center relative shrink-0 w-[24px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "63" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="content-stretch flex gap-[16px] items-center relative" data-name="Pagination">
            <div className="flex items-center justify-center relative shrink-0 size-[8px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
              <div className="flex-none rotate-90">
                <div className="relative size-[8px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" fill="var(--fill-0, #63CC63)" id="Ellipse 2" r="4" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#63cc63] text-[16px] tracking-[0.8px]">PROCESO</p>
            <div className="h-0 relative shrink-0 w-[100px]">
              <div className="absolute inset-[-1.5px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 1.5">
                  <line id="Line 2" stroke="var(--stroke-0, #63CC63)" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="99.25" y1="0.75" y2="0.75" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GgScrollV />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[-254.41%_-596.53%_-208.7%_-191.97%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3625.07 2320.01">
        <g id="Group">
          <path d={svgPaths.p303a4c00} fill="url(#paint0_linear_1_3157)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3157" x1="-1.69314" x2="3600.64" y1="1776.33" y2="889.647">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[-251.21%_-594.37%_-208.89%_-189.88%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3607.75 2307.6">
        <g id="Group">
          <path d={svgPaths.pc1a0b00} fill="url(#paint0_linear_1_3261)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3261" x1="-1.68507" x2="3583.2" y1="1766.83" y2="883.934">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[-247.95%_-592.2%_-209.07%_-187.8%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3590.38 2294.94">
        <g id="Group">
          <path d={svgPaths.pad5cb80} fill="url(#paint0_linear_1_3208)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3208" x1="-1.67696" x2="3565.68" y1="1757.14" y2="877.963">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[-244.69%_-590.04%_-209.26%_-185.71%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3573.08 2282.26">
        <g id="Group">
          <path d={svgPaths.p3b769e40} fill="url(#paint0_linear_1_3326)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3326" x1="-1.66888" x2="3548.21" y1="1747.43" y2="871.94">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[-241.42%_-587.89%_-209.44%_-183.63%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3555.77 2269.57">
        <g id="Group">
          <path d={svgPaths.p21cf1800} fill="url(#paint0_linear_1_3102)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3102" x1="-1.66079" x2="3530.73" y1="1737.71" y2="865.911">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[-238.14%_-585.74%_-209.65%_-181.54%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3538.5 2256.89">
        <g id="Group">
          <path d={svgPaths.p25481272} fill="url(#paint0_linear_1_3047)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3047" x1="-1.65272" x2="3513.28" y1="1728" y2="859.876">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[-234.87%_-583.6%_-209.83%_-179.46%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3521.25 2244.18">
        <g id="Group">
          <path d={svgPaths.p2bb67680} fill="url(#paint0_linear_1_3273)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3273" x1="-1.64467" x2="3495.85" y1="1718.27" y2="853.798">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[-231.6%_-581.5%_-210.01%_-177.37%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3504.16 2231.45">
        <g id="Group">
          <path d={svgPaths.p39d37b00} fill="url(#paint0_linear_1_3169)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3169" x1="-1.63669" x2="3478.55" y1="1708.52" y2="847.611">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[-228.32%_-579.37%_-210.19%_-175.28%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3486.97 2218.69">
        <g id="Group">
          <path d={svgPaths.p1ae7ef00} fill="url(#paint0_linear_1_3304)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3304" x1="-1.62866" x2="3461.16" y1="1698.75" y2="841.447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[-225.04%_-577.25%_-210.39%_-173.2%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3469.84 2205.96">
        <g id="Group">
          <path d={svgPaths.p6177b00} fill="url(#paint0_linear_1_3298)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3298" x1="-1.62063" x2="3443.83" y1="1689.01" y2="835.286">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute inset-[-221.75%_-575.15%_-210.58%_-171.11%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3452.76 2193.18">
        <g id="Group">
          <path d={svgPaths.p2d562f00} fill="url(#paint0_linear_1_3061)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3061" x1="-1.61268" x2="3426.53" y1="1679.22" y2="829.043">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[-218.46%_-573.06%_-210.77%_-169.03%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3435.72 2180.42">
        <g id="Group">
          <path d={svgPaths.pc4c6b80} fill="url(#paint0_linear_1_3246)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3246" x1="-1.60472" x2="3409.26" y1="1669.45" y2="822.812">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute inset-[-215.18%_-570.93%_-210.95%_-166.94%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3418.52 2167.63">
        <g id="Group">
          <path d={svgPaths.p109bbbc0} fill="url(#paint0_linear_1_3264)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3264" x1="-1.59669" x2="3391.86" y1="1659.66" y2="816.614">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute inset-[-211.89%_-568.91%_-211.14%_-164.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3401.74 2154.86">
        <g id="Group">
          <path d={svgPaths.p3e2dde80} fill="url(#paint0_linear_1_3320)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3320" x1="-1.58885" x2="3374.82" y1="1649.88" y2="810.234">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute inset-[-208.59%_-566.82%_-211.33%_-162.77%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3384.73 2142.05">
        <g id="Group">
          <path d={svgPaths.p32d2a500} fill="url(#paint0_linear_1_3276)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3276" x1="-1.5809" x2="3357.57" y1="1640.07" y2="803.931">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute inset-[-205.27%_-564.82%_-211.53%_-160.68%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3368.02 2129.2">
        <g id="Group">
          <path d={svgPaths.pec99240} fill="url(#paint0_linear_1_3323)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3323" x1="-1.5731" x2="3340.59" y1="1630.24" y2="797.432">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute inset-[-201.99%_-562.82%_-211.71%_-158.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3351.35 2116.42">
        <g id="Group">
          <path d={svgPaths.p251be440} fill="url(#paint0_linear_1_3166)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3166" x1="-1.56531" x2="3323.63" y1="1620.45" y2="790.989">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute inset-[-198.67%_-560.83%_-211.91%_-156.51%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3334.76 2103.56">
        <g id="Group">
          <path d={svgPaths.p24c22c00} fill="url(#paint0_linear_1_3334)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3334" x1="-1.55756" x2="3306.74" y1="1610.6" y2="784.429">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute inset-[-195.37%_-558.9%_-212.08%_-154.42%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3318.36 2090.67">
        <g id="Group">
          <path d={svgPaths.p35480980} fill="url(#paint0_linear_1_3148)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3148" x1="-1.5499" x2="3290.01" y1="1600.73" y2="777.738">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute inset-[-192.06%_-556.96%_-212.27%_-152.34%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3301.95 2077.81">
        <g id="Group">
          <path d={svgPaths.p21690f80} fill="url(#paint0_linear_1_3267)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3267" x1="-1.54218" x2="3273.27" y1="1590.89" y2="771.092">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute inset-[-188.76%_-555.07%_-212.46%_-150.25%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3285.72 2065.01">
        <g id="Group">
          <path d={svgPaths.p16f0ff80} fill="url(#paint0_linear_1_3255)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3255" x1="-1.53466" x2="3256.7" y1="1581.09" y2="764.417">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[-185.44%_-553.25%_-212.65%_-148.16%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3269.76 2052.16">
        <g id="Group">
          <path d={svgPaths.p3c904580} fill="url(#paint0_linear_1_3243)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3243" x1="-1.5272" x2="3240.35" y1="1571.25" y2="757.558">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute inset-[-182.13%_-551.45%_-212.84%_-146.08%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3253.91 2039.29">
        <g id="Group">
          <path d={svgPaths.p31ab500} fill="url(#paint0_linear_1_3258)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3258" x1="-1.51977" x2="3224.1" y1="1561.39" y2="750.621">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute inset-[-178.83%_-549.69%_-213.02%_-143.99%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3238.21 2026.43">
        <g id="Group">
          <path d={svgPaths.p1de29880} fill="url(#paint0_linear_1_3193)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3193" x1="-1.51247" x2="3207.97" y1="1551.55" y2="743.634">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute inset-[-175.55%_-547.99%_-213.21%_-141.91%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3222.78 2013.71">
        <g id="Group">
          <path d={svgPaths.p20826680} fill="url(#paint0_linear_1_3234)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3234" x1="-1.50526" x2="3192.11" y1="1541.81" y2="736.665">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute inset-[-172.2%_-546.38%_-213.4%_-139.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.7 2000.65">
        <g id="Group">
          <path d={svgPaths.p35bc9900} fill="url(#paint0_linear_1_3227)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3227" x1="-1.49822" x2="3176.48" y1="1531.81" y2="729.151">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute inset-[-168.88%_-544.82%_-213.58%_-137.74%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3192.83 1987.76">
        <g id="Group">
          <path d={svgPaths.p30d89f70} fill="url(#paint0_linear_1_3172)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3172" x1="-1.49127" x2="3161.07" y1="1521.94" y2="721.721">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute inset-[-165.56%_-543.35%_-213.77%_-135.65%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3178.32 1974.85">
        <g id="Group">
          <path d={svgPaths.p14645332} fill="url(#paint0_linear_1_3307)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3307" x1="-1.48449" x2="3145.95" y1="1512.05" y2="714.1">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute inset-[-162.25%_-542%_-213.97%_-133.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3164.28 1962.03">
        <g id="Group">
          <path d={svgPaths.pc662a00} fill="url(#paint0_linear_1_3211)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3211" x1="-1.47786" x2="3131.27" y1="1502.24" y2="706.356">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute inset-[-158.93%_-540.74%_-214.15%_-131.48%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3150.66 1949.11">
        <g id="Group">
          <path d={svgPaths.p1cc84000} fill="url(#paint0_linear_1_3202)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3202" x1="-1.47158" x2="3116.92" y1="1492.35" y2="698.283">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute inset-[-155.63%_-539.6%_-214.34%_-129.39%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3137.49 1936.28">
        <g id="Group">
          <path d={svgPaths.p2399a680} fill="url(#paint0_linear_1_3196)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3196" x1="-1.46543" x2="3102.97" y1="1482.53" y2="690.107">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute inset-[-152.3%_-538.55%_-214.53%_-127.3%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3124.68 1923.35">
        <g id="Group">
          <path d={svgPaths.p10b9f600} fill="url(#paint0_linear_1_3184)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3184" x1="-1.45944" x2="3089.31" y1="1472.63" y2="681.637">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute inset-[-148.99%_-537.63%_-214.71%_-125.22%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3112.43 1910.47">
        <g id="Group">
          <path d={svgPaths.p198c6e00} fill="url(#paint0_linear_1_3286)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3286" x1="-1.45372" x2="3076.15" y1="1462.76" y2="672.936">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute inset-[-145.67%_-536.84%_-214.9%_-123.13%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3100.68 1897.56">
        <g id="Group">
          <path d={svgPaths.p2abb9a00} fill="url(#paint0_linear_1_3292)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3292" x1="-1.44823" x2="3063.39" y1="1452.88" y2="663.974">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute inset-[-142.36%_-538.79%_-215.1%_-121.05%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3100.16 1884.71">
        <g id="Group">
          <path d={svgPaths.p8c35100} fill="url(#paint0_linear_1_3270)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3270" x1="-1.44788" x2="3060.34" y1="1443.04" y2="649.676">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute inset-[-139.06%_-541.81%_-215.28%_-118.96%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3103.96 1871.86">
        <g id="Group">
          <path d={svgPaths.p11a08200} fill="url(#paint0_linear_1_3187)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3187" x1="-1.44977" x2="3060.96" y1="1433.2" y2="633.253">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute inset-[-135.74%_-544.87%_-215.46%_-116.87%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3107.91 1858.95">
        <g id="Group">
          <path d={svgPaths.pc253000} fill="url(#paint0_linear_1_2990)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2990" x1="-1.45161" x2="3061.62" y1="1423.32" y2="616.61">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute inset-[-132.43%_-547.94%_-215.65%_-114.79%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3111.94 1846.1">
        <g id="Group">
          <path d={svgPaths.p3e591f00} fill="url(#paint0_linear_1_3160)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3160" x1="-1.45349" x2="3062.3" y1="1413.48" y2="599.922">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute inset-[-129.12%_-551.05%_-215.84%_-112.7%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3116.13 1833.25">
        <g id="Group">
          <path d={svgPaths.p2afc5b80} fill="url(#paint0_linear_1_3154)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3154" x1="-1.45545" x2="3063.02" y1="1403.64" y2="583.078">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute inset-[-125.81%_-554.18%_-216.04%_-110.62%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3120.39 1820.4">
        <g id="Group">
          <path d={svgPaths.p3d2a6590} fill="url(#paint0_linear_1_3178)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3178" x1="-1.45732" x2="3063.74" y1="1393.8" y2="566.128">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute inset-[-122.53%_-557.37%_-216.22%_-108.53%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3124.87 1807.64">
        <g id="Group">
          <path d={svgPaths.p225db7b8} fill="url(#paint0_linear_1_3142)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3142" x1="-1.45953" x2="3064.58" y1="1384.03" y2="549.089">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute inset-[-119.22%_-560.54%_-216.4%_-106.44%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3129.3 1794.77">
        <g id="Group">
          <path d={svgPaths.p15b2d890} fill="url(#paint0_linear_1_3181)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3181" x1="-1.46143" x2="3065.27" y1="1374.17" y2="531.863">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute inset-[-115.92%_-563.73%_-216.59%_-104.36%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3133.8 1781.95">
        <g id="Group">
          <path d={svgPaths.p23b47b00} fill="url(#paint0_linear_1_3133)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3133" x1="-1.4637" x2="3065.94" y1="1364.36" y2="514.591">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute inset-[-112.63%_-566.93%_-216.78%_-102.27%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3138.36 1769.17">
        <g id="Group">
          <path d={svgPaths.p1a255100} fill="url(#paint0_linear_1_3020)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3020" x1="-1.46567" x2="3066.58" y1="1354.58" y2="497.239">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute inset-[-109.33%_-570.17%_-216.97%_-100.19%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3143.05 1756.34">
        <g id="Group">
          <path d={svgPaths.p33569180} fill="url(#paint0_linear_1_3130)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3130" x1="-1.46802" x2="3067.23" y1="1344.75" y2="479.677">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute inset-[-107.49%_-573.39%_-217.16%_-98.1%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3147.67 1749.58">
        <g id="Group">
          <path d={svgPaths.p4b2f00} fill="url(#paint0_linear_1_3127)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3127" x1="-1.46995" x2="3069.32" y1="1339.57" y2="469.281">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute inset-[-106.91%_-576.62%_-217.34%_-96.01%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3152.36 1747.91">
        <g id="Group">
          <path d={svgPaths.p8f39580} fill="url(#paint0_linear_1_3124)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3124" x1="-1.47229" x2="3072.77" y1="1338.3" y2="464.9">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute inset-[-106.35%_-579.87%_-217.53%_-93.93%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3157.11 1746.39">
        <g id="Group">
          <path d={svgPaths.p11d0db80} fill="url(#paint0_linear_1_3117)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3117" x1="-1.47455" x2="3076.31" y1="1337.14" y2="460.653">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group50() {
  return (
    <div className="absolute inset-[-105.78%_-583.12%_-217.72%_-91.84%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3161.87 1744.83">
        <g id="Group">
          <path d={svgPaths.p36aea1f2} fill="url(#paint0_linear_1_3289)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3289" x1="-1.47681" x2="3079.83" y1="1335.94" y2="456.338">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group51() {
  return (
    <div className="absolute inset-[-105.23%_-586.4%_-217.91%_-89.76%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3166.71 1743.32">
        <g id="Group">
          <path d={svgPaths.p3aa0f280} fill="url(#paint0_linear_1_3111)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3111" x1="-1.47907" x2="3083.43" y1="1334.79" y2="452.052">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group52() {
  return (
    <div className="absolute inset-[-104.68%_-589.67%_-218.1%_-87.67%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.57 1741.84">
        <g id="Group">
          <path d={svgPaths.pe5de880} fill="url(#paint0_linear_1_3224)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3224" x1="-1.48134" x2="3087.05" y1="1333.65" y2="447.771">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group53() {
  return (
    <div className="absolute inset-[-104.13%_-592.96%_-218.28%_-85.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3176.45 1740.34">
        <g id="Group">
          <path d={svgPaths.p2a6aef00} fill="url(#paint0_linear_1_3249)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3249" x1="-1.48362" x2="3090.67" y1="1332.5" y2="443.447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group54() {
  return (
    <div className="absolute inset-[-103.59%_-596.24%_-218.47%_-83.5%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.35 1738.89">
        <g id="Group">
          <path d={svgPaths.p890e2f0} fill="url(#paint0_linear_1_3105)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3105" x1="-1.48591" x2="3094.31" y1="1331.39" y2="439.172">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group55() {
  return (
    <div className="absolute inset-[-103.05%_-599.54%_-218.66%_-81.41%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.3 1737.45">
        <g id="Group">
          <path d={svgPaths.p249d4900} fill="url(#paint0_linear_1_3163)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3163" x1="-1.48822" x2="3097.99" y1="1330.29" y2="434.877">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group56() {
  return (
    <div className="absolute inset-[-102.51%_-602.83%_-218.85%_-79.33%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.19 1735.99">
        <g id="Group">
          <path d={svgPaths.p1f89f00} fill="url(#paint0_linear_1_3099)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3099" x1="-1.49051" x2="3101.61" y1="1329.17" y2="430.587">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group57() {
  return (
    <div className="absolute inset-[-101.98%_-606.13%_-220.09%_-77.24%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3196.14 1738.91">
        <g id="Group">
          <path d={svgPaths.p20c2bf00} fill="url(#paint0_linear_1_3237)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3237" x1="-1.49282" x2="3106.48" y1="1331.41" y2="431.525">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group58() {
  return (
    <div className="absolute inset-[-101.45%_-609.42%_-222.72%_-75.16%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3201.08 1747.59">
        <g id="Group">
          <path d={svgPaths.p10601800} fill="url(#paint0_linear_1_2996)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2996" x1="-1.49513" x2="3112.93" y1="1338.05" y2="439.403">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group59() {
  return (
    <div className="absolute inset-[-100.9%_-612.73%_-225.36%_-73.07%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3206.06 1756.21">
        <g id="Group">
          <path d={svgPaths.p2cc24300} fill="url(#paint0_linear_1_3093)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3093" x1="-1.49746" x2="3119.39" y1="1344.66" y2="447.162">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group60() {
  return (
    <div className="absolute inset-[-100.38%_-616.04%_-228%_-70.98%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3211.07 1764.93">
        <g id="Group">
          <path d={svgPaths.p18341a80} fill="url(#paint0_linear_1_3087)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3087" x1="-1.49979" x2="3125.87" y1="1351.33" y2="455.016">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group61() {
  return (
    <div className="absolute inset-[-99.84%_-619.37%_-230.64%_-68.9%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3216.13 1773.58">
        <g id="Group">
          <path d={svgPaths.p20a7c840} fill="url(#paint0_linear_1_3081)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3081" x1="-1.50197" x2="3132.37" y1="1357.96" y2="462.755">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group62() {
  return (
    <div className="absolute inset-[-99.31%_-622.69%_-233.28%_-66.81%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3221.18 1782.3">
        <g id="Group">
          <path d={svgPaths.p37c7780} fill="url(#paint0_linear_1_3205)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3205" x1="-1.50451" x2="3138.86" y1="1364.63" y2="470.554">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group63() {
  return (
    <div className="absolute inset-[-98.8%_-625.98%_-235.92%_-64.72%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3226.06 1791.07">
        <g id="Group">
          <path d={svgPaths.p2395bd80} fill="url(#paint0_linear_1_3078)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3078" x1="-1.5068" x2="3145.22" y1="1371.34" y2="478.493">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group64() {
  return (
    <div className="absolute inset-[-97.34%_-622.8%_-234.55%_-66.95%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3222.21 1779.41">
        <g id="Group">
          <path d={svgPaths.p1892d700} fill="url(#paint0_linear_1_3096)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3096" x1="-1.50498" x2="3138.95" y1="1362.41" y2="466.579">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group65() {
  return (
    <div className="absolute inset-[-95.89%_-619.63%_-233.18%_-69.18%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3218.34 1767.79">
        <g id="Group">
          <path d={svgPaths.p73d80e0} fill="url(#paint0_linear_1_3108)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3108" x1="-1.50296" x2="3132.64" y1="1353.52" y2="454.694">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group66() {
  return (
    <div className="absolute inset-[-94.44%_-616.45%_-231.81%_-71.4%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3214.43 1756.17">
        <g id="Group">
          <path d={svgPaths.p17db6280} fill="url(#paint0_linear_1_3329)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3329" x1="-1.50127" x2="3126.26" y1="1344.62" y2="442.778">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group67() {
  return (
    <div className="absolute inset-[-93.01%_-613.31%_-230.44%_-73.63%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3210.7 1744.62">
        <g id="Group">
          <path d={svgPaths.p3b602e00} fill="url(#paint0_linear_1_3151)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3151" x1="-1.49962" x2="3120.02" y1="1335.78" y2="430.829">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group68() {
  return (
    <div className="absolute inset-[-91.57%_-610.19%_-229.08%_-75.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.04 1733.05">
        <g id="Group">
          <path d={svgPaths.p1bede891} fill="url(#paint0_linear_1_3314)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3314" x1="-1.49791" x2="3113.78" y1="1326.92" y2="418.785">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group69() {
  return (
    <div className="absolute inset-[-90.13%_-607.18%_-227.7%_-78.08%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3203.87 1721.46">
        <g id="Group">
          <path d={svgPaths.p278d5c00} fill="url(#paint0_linear_1_3075)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3075" x1="-1.49626" x2="3107.9" y1="1318.05" y2="406.432">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group70() {
  return (
    <div className="absolute inset-[-88.68%_-604.15%_-226.34%_-80.31%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3200.56 1709.88">
        <g id="Group">
          <path d={svgPaths.p31a46c00} fill="url(#paint0_linear_1_3064)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3064" x1="-1.49473" x2="3101.87" y1="1309.18" y2="394.118">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group71() {
  return (
    <div className="absolute inset-[-87.26%_-601.16%_-224.97%_-82.53%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3197.44 1698.36">
        <g id="Group">
          <path d={svgPaths.p105b1f10} fill="url(#paint0_linear_1_3050)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3050" x1="-1.49343" x2="3095.96" y1="1300.36" y2="381.739">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group72() {
  return (
    <div className="absolute inset-[-85.82%_-598.19%_-223.6%_-84.76%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3194.4 1686.79">
        <g id="Group">
          <path d={svgPaths.p203a4300} fill="url(#paint0_linear_1_3032)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3032" x1="-1.49201" x2="3090.06" y1="1291.5" y2="369.222">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group73() {
  return (
    <div className="absolute inset-[-84.39%_-595.26%_-222.23%_-86.98%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.53 1675.27">
        <g id="Group">
          <path d={svgPaths.p9ca8200} fill="url(#paint0_linear_1_3035)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3035" x1="-1.49067" x2="3084.26" y1="1282.68" y2="356.636">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group74() {
  return (
    <div className="absolute inset-[-82.96%_-592.37%_-220.86%_-89.21%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3188.85 1663.71">
        <g id="Group">
          <path d={svgPaths.p2149dc70} fill="url(#paint0_linear_1_3199)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3199" x1="-1.48941" x2="3078.56" y1="1273.83" y2="343.856">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group75() {
  return (
    <div className="absolute inset-[-81.54%_-589.53%_-219.49%_-91.43%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.31 1652.22">
        <g id="Group">
          <path d={svgPaths.p3b3e6200} fill="url(#paint0_linear_1_3026)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3026" x1="-1.48823" x2="3072.94" y1="1265.04" y2="331.048">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group76() {
  return (
    <div className="absolute inset-[-80.1%_-586.71%_-218.12%_-93.66%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3183.92 1640.65">
        <g id="Group">
          <path d={svgPaths.p9636280} fill="url(#paint0_linear_1_3221)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3221" x1="-1.48711" x2="3067.36" y1="1256.17" y2="318.007">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group77() {
  return (
    <div className="absolute inset-[-78.68%_-583.95%_-216.75%_-95.88%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.7 1629.16">
        <g id="Group">
          <path d={svgPaths.p321ceb80} fill="url(#paint0_linear_1_3072)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3072" x1="-1.48608" x2="3061.88" y1="1247.37" y2="304.933">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group78() {
  return (
    <div className="absolute inset-[-77.27%_-581.22%_-215.38%_-98.11%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3179.68 1617.69">
        <g id="Group">
          <path d={svgPaths.p1fd61280} fill="url(#paint0_linear_1_3023)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3023" x1="-1.48492" x2="3056.52" y1="1238.6" y2="291.743">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group79() {
  return (
    <div className="absolute inset-[-75.84%_-578.55%_-214.01%_-100.34%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3177.87 1606.19">
        <g id="Group">
          <path d={svgPaths.p3994c70} fill="url(#paint0_linear_1_3015)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3015" x1="-1.48429" x2="3051.24" y1="1229.79" y2="278.344">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group80() {
  return (
    <div className="absolute inset-[-74.44%_-575.94%_-212.64%_-102.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3176.28 1594.75">
        <g id="Group">
          <path d={svgPaths.p2f82d900} fill="url(#paint0_linear_1_3295)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3295" x1="-1.48354" x2="3046.1" y1="1221.03" y2="264.847">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group81() {
  return (
    <div className="absolute inset-[-73.03%_-573.36%_-211.27%_-104.79%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3174.84 1583.3">
        <g id="Group">
          <path d={svgPaths.p1d6b4500} fill="url(#paint0_linear_1_3067)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3067" x1="-1.48276" x2="3041.02" y1="1212.26" y2="251.208">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group82() {
  return (
    <div className="absolute inset-[-71.62%_-570.83%_-209.9%_-107.01%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3173.61 1571.86">
        <g id="Group">
          <path d={svgPaths.p3fd0c500} fill="url(#paint0_linear_1_3218)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3218" x1="-1.4823" x2="3036.03" y1="1203.51" y2="237.42">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group83() {
  return (
    <div className="absolute inset-[-70.24%_-568.37%_-208.53%_-109.24%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3172.62 1560.52">
        <g id="Group">
          <path d={svgPaths.p3e385300} fill="url(#paint0_linear_1_3041)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3041" x1="-1.48183" x2="3031.2" y1="1194.82" y2="223.566">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group84() {
  return (
    <div className="absolute inset-[-68.83%_-565.95%_-207.16%_-111.46%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.85 1549.08">
        <g id="Group">
          <path d={svgPaths.p140afc00} fill="url(#paint0_linear_1_3012)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3012" x1="-1.48148" x2="3026.43" y1="1186.06" y2="209.414">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group85() {
  return (
    <div className="absolute inset-[-67.45%_-563.6%_-205.79%_-113.69%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.35 1537.76">
        <g id="Group">
          <path d={svgPaths.p6f5cb80} fill="url(#paint0_linear_1_3090)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3090" x1="-1.48124" x2="3021.83" y1="1177.4" y2="195.203">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group86() {
  return (
    <div className="absolute inset-[-66.05%_-561.32%_-204.42%_-115.91%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.1 1526.35">
        <g id="Group">
          <path d={svgPaths.p3e70b400} fill="url(#paint0_linear_1_3009)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3009" x1="-1.4811" x2="3017.31" y1="1168.66" y2="180.683">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group87() {
  return (
    <div className="absolute inset-[-64.68%_-559.09%_-203.05%_-118.14%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.1 1515.05">
        <g id="Group">
          <path d={svgPaths.p2acffa00} fill="url(#paint0_linear_1_2999)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2999" x1="-1.48112" x2="3012.94" y1="1160" y2="166.098">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group88() {
  return (
    <div className="absolute inset-[-63.3%_-556.93%_-201.68%_-120.36%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.38 1503.73">
        <g id="Group">
          <path d={svgPaths.pc557c00} fill="url(#paint0_linear_1_2993)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2993" x1="-1.48125" x2="3008.69" y1="1151.34" y2="151.275">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group89() {
  return (
    <div className="absolute inset-[-61.94%_-554.85%_-200.31%_-122.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.97 1492.5">
        <g id="Group">
          <path d={svgPaths.p3c1ec100} fill="url(#paint0_linear_1_3240)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3240" x1="-1.48153" x2="3004.63" y1="1142.74" y2="136.32">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group90() {
  return (
    <div className="absolute inset-[-60.58%_-552.85%_-198.94%_-124.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3172.86 1481.25">
        <g id="Group">
          <path d={svgPaths.p2346f080} fill="url(#paint0_linear_1_3084)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3084" x1="-1.48195" x2="3000.69" y1="1134.13" y2="121.114">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group91() {
  return (
    <div className="absolute inset-[-59.24%_-550.92%_-197.57%_-127.04%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3174.09 1470.07">
        <g id="Group">
          <path d={svgPaths.p2fa9fc00} fill="url(#paint0_linear_1_3029)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3029" x1="-1.48252" x2="2996.93" y1="1125.57" y2="105.732">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group92() {
  return (
    <div className="absolute inset-[-57.9%_-549.09%_-196.2%_-129.27%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3175.69 1458.92">
        <g id="Group">
          <path d={svgPaths.p265b2800} fill="url(#paint0_linear_1_2987)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2987" x1="-1.48327" x2="2993.35" y1="1117.03" y2="90.1029">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group93() {
  return (
    <div className="absolute inset-[-56.57%_-547.3%_-194.83%_-131.49%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3177.47 1447.8">
        <g id="Group">
          <path d={svgPaths.p37c50a80} fill="url(#paint0_linear_1_3283)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3283" x1="-1.4841" x2="2989.82" y1="1108.52" y2="74.3456">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group94() {
  return (
    <div className="absolute inset-[-55.27%_-545.5%_-193.46%_-133.72%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3179.23 1436.79">
        <g id="Group">
          <path d={svgPaths.p35c2a00} fill="url(#paint0_linear_1_3175)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3175" x1="-1.48492" x2="2986.21" y1="1100.08" y2="58.6658">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group95() {
  return (
    <div className="absolute inset-[-53.96%_-543.72%_-192.09%_-135.94%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.02 1425.76">
        <g id="Group">
          <path d={svgPaths.p37b04600} fill="url(#paint0_linear_1_2984)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2984" x1="-1.48576" x2="2982.5" y1="1091.64" y2="42.8775">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group96() {
  return (
    <div className="absolute inset-[-52.68%_-541.92%_-190.72%_-138.17%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3182.78 1414.81">
        <g id="Group">
          <path d={svgPaths.p30fea280} fill="url(#paint0_linear_1_3301)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3301" x1="-1.48656" x2="2978.7" y1="1083.26" y2="27.1447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group97() {
  return (
    <div className="absolute inset-[-51.4%_-540.13%_-189.35%_-140.4%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3184.56 1403.9">
        <g id="Group">
          <path d={svgPaths.p1f2e0388} fill="url(#paint0_linear_1_2981)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2981" x1="-1.48741" x2="2974.8" y1="1074.91" y2="11.3877">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group98() {
  return (
    <div className="absolute inset-[-50.15%_-538.34%_-187.99%_-142.62%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.32 1393.12">
        <g id="Group">
          <path d={svgPaths.p2fc32100} fill="url(#paint0_linear_1_2978)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2978" x1="-1.48802" x2="2970.84" y1="1066.65" y2="-4.26403">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group99() {
  return (
    <div className="absolute inset-[-48.91%_-536.56%_-186.62%_-144.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3188.12 1382.36">
        <g id="Group">
          <path d={svgPaths.p34f0480} fill="url(#paint0_linear_1_2975)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2975" x1="-1.48892" x2="2966.8" y1="1058.41" y2="-19.9875">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group100() {
  return (
    <div className="absolute inset-[-47.69%_-534.76%_-185.25%_-147.07%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3189.88 1371.68">
        <g id="Group">
          <path d={svgPaths.p359a3e00} fill="url(#paint0_linear_1_2972)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2972" x1="-1.4899" x2="2962.64" y1="1050.23" y2="-35.6332">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group101() {
  return (
    <div className="absolute inset-[-46.51%_-532.97%_-183.88%_-149.3%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.65 1361.21">
        <g id="Group">
          <path d={svgPaths.p38c76980} fill="url(#paint0_linear_1_2969)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2969" x1="-1.49072" x2="2958.48" y1="1042.22" y2="-51.0723">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group102() {
  return (
    <div className="absolute inset-[-45.4%_-531.18%_-182.51%_-151.52%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3193.45 1350.96">
        <g id="Group">
          <path d={svgPaths.p9ce5500} fill="url(#paint0_linear_1_3038)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3038" x1="-1.49156" x2="2954.34" y1="1034.37" y2="-66.2949">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group103() {
  return (
    <div className="absolute inset-[-44.29%_-529.39%_-181.14%_-153.75%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3195.2 1340.76">
        <g id="Group">
          <path d={svgPaths.p16e4b880} fill="url(#paint0_linear_1_3145)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3145" x1="-1.4923" x2="2950.07" y1="1026.56" y2="-81.4844">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group104() {
  return (
    <div className="absolute inset-[-43.22%_-527.59%_-179.77%_-155.97%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3196.96 1330.71">
        <g id="Group">
          <path d={svgPaths.p11aeec00} fill="url(#paint0_linear_1_2962)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2962" x1="-1.4932" x2="2945.77" y1="1018.87" y2="-96.5295">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group105() {
  return (
    <div className="absolute inset-[-42.17%_-525.8%_-178.4%_-158.2%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3198.74 1320.73">
        <g id="Group">
          <path d={svgPaths.pd9cf160} fill="url(#paint0_linear_1_3114)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3114" x1="-1.49403" x2="2941.4" y1="1011.22" y2="-111.564">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group106() {
  return (
    <div className="absolute inset-[-41.13%_-524.01%_-177.03%_-160.42%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3200.51 1310.81">
        <g id="Group">
          <path d={svgPaths.p22b59800} fill="url(#paint0_linear_1_2959)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2959" x1="-1.49486" x2="2936.93" y1="1003.63" y2="-126.562">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group107() {
  return (
    <div className="absolute inset-[-40.13%_-522.22%_-175.66%_-162.65%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3202.29 1301.07">
        <g id="Group">
          <path d={svgPaths.p8f48d00} fill="url(#paint0_linear_1_2956)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2956" x1="-1.49569" x2="2932.45" y1="996.169" y2="-141.386">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group108() {
  return (
    <div className="absolute inset-[-39.15%_-520.43%_-174.29%_-164.88%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3204.04 1291.38">
        <g id="Group">
          <path d={svgPaths.p28ec9080} fill="url(#paint0_linear_1_3190)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3190" x1="-1.49634" x2="2927.87" y1="988.756" y2="-156.163">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group109() {
  return (
    <div className="absolute inset-[-38.22%_-518.64%_-172.92%_-167.1%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3205.83 1281.89">
        <g id="Group">
          <path d={svgPaths.p3ad53a00} fill="url(#paint0_linear_1_2953)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2953" x1="-1.49715" x2="2923.3" y1="981.484" y2="-170.761">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group110() {
  return (
    <div className="absolute inset-[-37.3%_-516.85%_-171.55%_-169.33%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.61 1272.48">
        <g id="Group">
          <path d={svgPaths.p1c047900} fill="url(#paint0_linear_1_2950)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2950" x1="-1.49818" x2="2918.66" y1="974.282" y2="-185.285">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group111() {
  return (
    <div className="absolute inset-[-36.43%_-515.06%_-170.18%_-171.55%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3209.38 1263.24">
        <g id="Group">
          <path d={svgPaths.p1cc7aa80} fill="url(#paint0_linear_1_2947)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2947" x1="-1.49901" x2="2914" y1="967.204" y2="-199.627">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group112() {
  return (
    <div className="absolute inset-[-35.58%_-513.27%_-168.81%_-173.78%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3211.17 1254.1">
        <g id="Group">
          <path d={svgPaths.p8a4bc00} fill="url(#paint0_linear_1_2944)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2944" x1="-1.49974" x2="2909.29" y1="960.207" y2="-213.879">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group113() {
  return (
    <div className="absolute inset-[-34.78%_-511.48%_-167.44%_-176.01%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3212.94 1245.12">
        <g id="Group">
          <path d={svgPaths.p3dfc2f00} fill="url(#paint0_linear_1_3044)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3044" x1="-1.50063" x2="2904.55" y1="953.337" y2="-227.94">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group114() {
  return (
    <div className="absolute inset-[-34.01%_-509.69%_-166.07%_-178.23%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3214.71 1236.34">
        <g id="Group">
          <path d={svgPaths.p3ab7fef0} fill="url(#paint0_linear_1_2941)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2941" x1="-1.50149" x2="2899.83" y1="946.612" y2="-241.779">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group115() {
  return (
    <div className="absolute inset-[-33.3%_-507.9%_-164.7%_-180.46%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3216.52 1227.75">
        <g id="Group">
          <path d={svgPaths.p1106c700} fill="url(#paint0_linear_1_2938)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2938" x1="-1.50233" x2="2895.14" y1="940.036" y2="-255.405">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group116() {
  return (
    <div className="absolute inset-[-33.2%_-506.1%_-163.33%_-182.68%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3218.24 1221.71">
        <g id="Group">
          <path d={svgPaths.p3650ddf0} fill="url(#paint0_linear_1_2935)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2935" x1="-1.50314" x2="2892.05" y1="935.406" y2="-265.314">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group117() {
  return (
    <div className="absolute inset-[-32.59%_-504.32%_-161.96%_-184.91%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3220.05 1213.56">
        <g id="Group">
          <path d={svgPaths.p461aa00} fill="url(#paint0_linear_1_2932)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2932" x1="-1.50399" x2="2887.48" y1="929.168" y2="-278.382">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group118() {
  return (
    <div className="absolute inset-[-32.02%_-502.52%_-160.59%_-187.13%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3221.8 1205.58">
        <g id="Group">
          <path d={svgPaths.p413e080} fill="url(#paint0_linear_1_2929)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2929" x1="-1.50481" x2="2882.89" y1="923.063" y2="-291.201">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group119() {
  return (
    <div className="absolute inset-[-31.48%_-500.73%_-159.22%_-189.36%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3223.57 1197.7">
        <g id="Group">
          <path d={svgPaths.p1b5ca600} fill="url(#paint0_linear_1_3252)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3252" x1="-1.50548" x2="2878.26" y1="917.025" y2="-303.946">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group120() {
  return (
    <div className="absolute inset-[-30.97%_-498.94%_-157.85%_-191.58%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3225.34 1189.96">
        <g id="Group">
          <path d={svgPaths.p13727c0} fill="url(#paint0_linear_1_2926)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2926" x1="-1.50646" x2="2873.63" y1="911.102" y2="-316.506">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group121() {
  return (
    <div className="absolute inset-[-30.17%_-497.15%_-156.48%_-193.81%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3227.12 1181.02">
        <g id="Group">
          <path d={svgPaths.p2ef0100} fill="url(#paint0_linear_1_2923)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2923" x1="-1.50717" x2="2868" y1="904.256" y2="-330.901">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group122() {
  return (
    <div className="absolute inset-[-29.86%_-495.36%_-155.11%_-196.04%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3228.91 1174.1">
        <g id="Group">
          <path d={svgPaths.p22e241c0} fill="url(#paint0_linear_1_2920)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2920" x1="-1.50812" x2="2863.79" y1="898.954" y2="-342.355">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group123() {
  return (
    <div className="absolute inset-[-29.64%_-493.57%_-153.74%_-198.26%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3230.67 1167.55">
        <g id="Group">
          <path d={svgPaths.p2715c480} fill="url(#paint0_linear_1_2917)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2917" x1="-1.50895" x2="2859.77" y1="893.944" y2="-353.249">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group124() {
  return (
    <div className="absolute inset-[-29.47%_-491.79%_-152.37%_-200.49%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3232.47 1161.18">
        <g id="Group">
          <path d={svgPaths.p10e14600} fill="url(#paint0_linear_1_2914)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2914" x1="-1.50979" x2="2855.83" y1="889.064" y2="-363.946">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[-254.41%_-625.98%_-235.92%_-200.49%] mix-blend-luminosity" data-name="Group">
      <Group2 />
      <Group3 />
      <Group4 />
      <Group5 />
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
      <Group12 />
      <Group13 />
      <Group14 />
      <Group15 />
      <Group16 />
      <Group17 />
      <Group18 />
      <Group19 />
      <Group20 />
      <Group21 />
      <Group22 />
      <Group23 />
      <Group24 />
      <Group25 />
      <Group26 />
      <Group27 />
      <Group28 />
      <Group29 />
      <Group30 />
      <Group31 />
      <Group32 />
      <Group33 />
      <Group34 />
      <Group35 />
      <Group36 />
      <Group37 />
      <Group38 />
      <Group39 />
      <Group40 />
      <Group41 />
      <Group42 />
      <Group43 />
      <Group44 />
      <Group45 />
      <Group46 />
      <Group47 />
      <Group48 />
      <Group49 />
      <Group50 />
      <Group51 />
      <Group52 />
      <Group53 />
      <Group54 />
      <Group55 />
      <Group56 />
      <Group57 />
      <Group58 />
      <Group59 />
      <Group60 />
      <Group61 />
      <Group62 />
      <Group63 />
      <Group64 />
      <Group65 />
      <Group66 />
      <Group67 />
      <Group68 />
      <Group69 />
      <Group70 />
      <Group71 />
      <Group72 />
      <Group73 />
      <Group74 />
      <Group75 />
      <Group76 />
      <Group77 />
      <Group78 />
      <Group79 />
      <Group80 />
      <Group81 />
      <Group82 />
      <Group83 />
      <Group84 />
      <Group85 />
      <Group86 />
      <Group87 />
      <Group88 />
      <Group89 />
      <Group90 />
      <Group91 />
      <Group92 />
      <Group93 />
      <Group94 />
      <Group95 />
      <Group96 />
      <Group97 />
      <Group98 />
      <Group99 />
      <Group100 />
      <Group101 />
      <Group102 />
      <Group103 />
      <Group104 />
      <Group105 />
      <Group106 />
      <Group107 />
      <Group108 />
      <Group109 />
      <Group110 />
      <Group111 />
      <Group112 />
      <Group113 />
      <Group114 />
      <Group115 />
      <Group116 />
      <Group117 />
      <Group118 />
      <Group119 />
      <Group120 />
      <Group121 />
      <Group122 />
      <Group123 />
      <Group124 />
    </div>
  );
}

function Group125() {
  return (
    <div className="h-[46px] relative w-[45.99px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.9898 45.9998">
        <g id="Group">
          <path d={svgPaths.p36d58180} fill="var(--fill-0, #FBFBFB)" id="Vector" />
          <path d={svgPaths.pa0f9e00} fill="var(--fill-0, #FBFBFB)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame76() {
  return (
    <div className="absolute bottom-0 content-stretch flex items-center left-0 overflow-clip px-[24px] w-[408px]">
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="NUM cards">
        <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[64px] tracking-[3.2px]">1</p>
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <Group125 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-col font-['Montserrat:Black',sans-serif] items-start justify-center not-italic relative shrink-0 text-[#fbfbfb] text-[24px] tracking-[1.2px]">
      <p className="leading-[1.5] relative shrink-0">DISCOVERY</p>
      <p className="leading-[0] relative shrink-0">
        <span className="leading-[1.5]">{`& `}</span>
        <span className="leading-[1.5] text-[#63cc63]">PLANNING</span>
      </p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame58 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px] w-full whitespace-pre-wrap">
      <p className="font-['Montserrat:Bold',sans-serif] relative shrink-0 w-full">Entendemos tu idea y la transformamos en un plan claro.</p>
      <p className="font-['Montserrat:Medium',sans-serif] relative shrink-0 w-full">Analizamos objetivos, contexto y necesidades reales del negocio y de los usuarios para definir el mejor camino antes de diseñar o desarrollar.</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
      <div className="content-stretch flex flex-col gap-[40px] items-start p-[32px] relative size-full">
        <Frame44 />
        <Frame22 />
      </div>
    </div>
  );
}

function Group127() {
  return (
    <div className="absolute inset-[-254.41%_-483.78%_-208.7%_-304.71%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3625.07 2320.01">
        <g id="Group">
          <path d={svgPaths.p303a4c00} fill="url(#paint0_linear_1_3157)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3157" x1="-1.69314" x2="3600.64" y1="1776.33" y2="889.647">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group128() {
  return (
    <div className="absolute inset-[-251.21%_-481.62%_-208.89%_-302.63%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3607.75 2307.6">
        <g id="Group">
          <path d={svgPaths.pc1a0b00} fill="url(#paint0_linear_1_3261)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3261" x1="-1.68507" x2="3583.2" y1="1766.83" y2="883.934">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group129() {
  return (
    <div className="absolute inset-[-247.95%_-479.45%_-209.07%_-300.54%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3590.38 2294.94">
        <g id="Group">
          <path d={svgPaths.pad5cb80} fill="url(#paint0_linear_1_3208)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3208" x1="-1.67696" x2="3565.68" y1="1757.14" y2="877.963">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group130() {
  return (
    <div className="absolute inset-[-244.69%_-477.3%_-209.26%_-298.46%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3573.08 2282.26">
        <g id="Group">
          <path d={svgPaths.p3b769e40} fill="url(#paint0_linear_1_3326)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3326" x1="-1.66888" x2="3548.21" y1="1747.43" y2="871.94">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group131() {
  return (
    <div className="absolute inset-[-241.42%_-475.14%_-209.44%_-296.37%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3555.77 2269.57">
        <g id="Group">
          <path d={svgPaths.p21cf1800} fill="url(#paint0_linear_1_3102)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3102" x1="-1.66079" x2="3530.73" y1="1737.71" y2="865.911">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group132() {
  return (
    <div className="absolute inset-[-238.14%_-472.99%_-209.65%_-294.29%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3538.5 2256.89">
        <g id="Group">
          <path d={svgPaths.p25481272} fill="url(#paint0_linear_1_3047)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3047" x1="-1.65272" x2="3513.28" y1="1728" y2="859.876">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group133() {
  return (
    <div className="absolute inset-[-234.87%_-470.85%_-209.83%_-292.2%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3521.25 2244.18">
        <g id="Group">
          <path d={svgPaths.p2bb67680} fill="url(#paint0_linear_1_3273)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3273" x1="-1.64467" x2="3495.85" y1="1718.27" y2="853.798">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group134() {
  return (
    <div className="absolute inset-[-231.6%_-468.75%_-210.01%_-290.11%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3504.16 2231.45">
        <g id="Group">
          <path d={svgPaths.p39d37b00} fill="url(#paint0_linear_1_3169)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3169" x1="-1.63669" x2="3478.55" y1="1708.52" y2="847.611">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group135() {
  return (
    <div className="absolute inset-[-228.32%_-466.62%_-210.19%_-288.03%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3486.97 2218.69">
        <g id="Group">
          <path d={svgPaths.p1ae7ef00} fill="url(#paint0_linear_1_3304)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3304" x1="-1.62866" x2="3461.16" y1="1698.75" y2="841.447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group136() {
  return (
    <div className="absolute inset-[-225.04%_-464.51%_-210.39%_-285.94%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3469.84 2205.96">
        <g id="Group">
          <path d={svgPaths.p6177b00} fill="url(#paint0_linear_1_3298)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3298" x1="-1.62063" x2="3443.83" y1="1689.01" y2="835.286">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group137() {
  return (
    <div className="absolute inset-[-221.75%_-462.41%_-210.58%_-283.86%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3452.76 2193.18">
        <g id="Group">
          <path d={svgPaths.p2d562f00} fill="url(#paint0_linear_1_3061)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3061" x1="-1.61268" x2="3426.53" y1="1679.22" y2="829.043">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group138() {
  return (
    <div className="absolute inset-[-218.46%_-460.32%_-210.77%_-281.77%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3435.72 2180.42">
        <g id="Group">
          <path d={svgPaths.pc4c6b80} fill="url(#paint0_linear_1_3246)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3246" x1="-1.60472" x2="3409.26" y1="1669.45" y2="822.812">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group139() {
  return (
    <div className="absolute inset-[-215.18%_-458.19%_-210.95%_-279.68%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3418.52 2167.63">
        <g id="Group">
          <path d={svgPaths.p109bbbc0} fill="url(#paint0_linear_1_3264)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3264" x1="-1.59669" x2="3391.86" y1="1659.66" y2="816.614">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group140() {
  return (
    <div className="absolute inset-[-211.89%_-456.16%_-211.14%_-277.6%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3401.74 2154.86">
        <g id="Group">
          <path d={svgPaths.p3e2dde80} fill="url(#paint0_linear_1_3320)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3320" x1="-1.58885" x2="3374.82" y1="1649.88" y2="810.234">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group141() {
  return (
    <div className="absolute inset-[-208.59%_-454.08%_-211.33%_-275.51%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3384.73 2142.05">
        <g id="Group">
          <path d={svgPaths.p32d2a500} fill="url(#paint0_linear_1_3276)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3276" x1="-1.5809" x2="3357.57" y1="1640.07" y2="803.931">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group142() {
  return (
    <div className="absolute inset-[-205.27%_-452.07%_-211.53%_-273.43%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3368.02 2129.2">
        <g id="Group">
          <path d={svgPaths.pec99240} fill="url(#paint0_linear_1_3323)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3323" x1="-1.5731" x2="3340.59" y1="1630.24" y2="797.432">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group143() {
  return (
    <div className="absolute inset-[-201.99%_-450.07%_-211.71%_-271.34%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3351.35 2116.42">
        <g id="Group">
          <path d={svgPaths.p251be440} fill="url(#paint0_linear_1_3166)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3166" x1="-1.56531" x2="3323.63" y1="1620.45" y2="790.989">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group144() {
  return (
    <div className="absolute inset-[-198.67%_-448.09%_-211.91%_-269.25%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3334.76 2103.56">
        <g id="Group">
          <path d={svgPaths.p24c22c00} fill="url(#paint0_linear_1_3334)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3334" x1="-1.55756" x2="3306.74" y1="1610.6" y2="784.429">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group145() {
  return (
    <div className="absolute inset-[-195.37%_-446.15%_-212.08%_-267.17%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3318.36 2090.67">
        <g id="Group">
          <path d={svgPaths.p35480980} fill="url(#paint0_linear_1_3148)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3148" x1="-1.5499" x2="3290.01" y1="1600.73" y2="777.738">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group146() {
  return (
    <div className="absolute inset-[-192.06%_-444.22%_-212.27%_-265.08%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3301.95 2077.81">
        <g id="Group">
          <path d={svgPaths.p21690f80} fill="url(#paint0_linear_1_3267)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3267" x1="-1.54218" x2="3273.27" y1="1590.89" y2="771.092">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group147() {
  return (
    <div className="absolute inset-[-188.76%_-442.33%_-212.46%_-263%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3285.72 2065.01">
        <g id="Group">
          <path d={svgPaths.p16f0ff80} fill="url(#paint0_linear_1_3255)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3255" x1="-1.53466" x2="3256.7" y1="1581.09" y2="764.417">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group148() {
  return (
    <div className="absolute inset-[-185.44%_-440.5%_-212.65%_-260.91%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3269.76 2052.16">
        <g id="Group">
          <path d={svgPaths.p3c904580} fill="url(#paint0_linear_1_3243)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3243" x1="-1.5272" x2="3240.35" y1="1571.25" y2="757.558">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group149() {
  return (
    <div className="absolute inset-[-182.13%_-438.7%_-212.84%_-258.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3253.91 2039.29">
        <g id="Group">
          <path d={svgPaths.p31ab500} fill="url(#paint0_linear_1_3258)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3258" x1="-1.51977" x2="3224.1" y1="1561.39" y2="750.621">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group150() {
  return (
    <div className="absolute inset-[-178.83%_-436.94%_-213.02%_-256.74%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3238.21 2026.43">
        <g id="Group">
          <path d={svgPaths.p1de29880} fill="url(#paint0_linear_1_3193)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3193" x1="-1.51247" x2="3207.97" y1="1551.55" y2="743.634">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group151() {
  return (
    <div className="absolute inset-[-175.55%_-435.25%_-213.21%_-254.65%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3222.78 2013.71">
        <g id="Group">
          <path d={svgPaths.p20826680} fill="url(#paint0_linear_1_3234)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3234" x1="-1.50526" x2="3192.11" y1="1541.81" y2="736.665">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group152() {
  return (
    <div className="absolute inset-[-172.2%_-433.64%_-213.4%_-252.57%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.7 2000.65">
        <g id="Group">
          <path d={svgPaths.p35bc9900} fill="url(#paint0_linear_1_3227)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3227" x1="-1.49822" x2="3176.48" y1="1531.81" y2="729.151">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group153() {
  return (
    <div className="absolute inset-[-168.88%_-432.08%_-213.58%_-250.48%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3192.83 1987.76">
        <g id="Group">
          <path d={svgPaths.p30d89f70} fill="url(#paint0_linear_1_3172)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3172" x1="-1.49127" x2="3161.07" y1="1521.94" y2="721.721">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group154() {
  return (
    <div className="absolute inset-[-165.56%_-430.6%_-213.77%_-248.39%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3178.32 1974.85">
        <g id="Group">
          <path d={svgPaths.p14645332} fill="url(#paint0_linear_1_3307)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3307" x1="-1.48449" x2="3145.95" y1="1512.05" y2="714.1">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group155() {
  return (
    <div className="absolute inset-[-162.25%_-429.25%_-213.97%_-246.31%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3164.28 1962.03">
        <g id="Group">
          <path d={svgPaths.pc662a00} fill="url(#paint0_linear_1_3211)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3211" x1="-1.47786" x2="3131.27" y1="1502.24" y2="706.356">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group156() {
  return (
    <div className="absolute inset-[-158.93%_-428%_-214.15%_-244.22%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3150.66 1949.11">
        <g id="Group">
          <path d={svgPaths.p1cc84000} fill="url(#paint0_linear_1_3202)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3202" x1="-1.47158" x2="3116.92" y1="1492.35" y2="698.283">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group157() {
  return (
    <div className="absolute inset-[-155.63%_-426.86%_-214.34%_-242.14%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3137.49 1936.28">
        <g id="Group">
          <path d={svgPaths.p2399a680} fill="url(#paint0_linear_1_3196)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3196" x1="-1.46543" x2="3102.97" y1="1482.53" y2="690.107">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group158() {
  return (
    <div className="absolute inset-[-152.3%_-425.8%_-214.53%_-240.05%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3124.68 1923.35">
        <g id="Group">
          <path d={svgPaths.p10b9f600} fill="url(#paint0_linear_1_3184)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3184" x1="-1.45944" x2="3089.31" y1="1472.63" y2="681.637">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group159() {
  return (
    <div className="absolute inset-[-148.99%_-424.89%_-214.71%_-237.96%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3112.43 1910.47">
        <g id="Group">
          <path d={svgPaths.p198c6e00} fill="url(#paint0_linear_1_3286)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3286" x1="-1.45372" x2="3076.15" y1="1462.76" y2="672.936">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group160() {
  return (
    <div className="absolute inset-[-145.67%_-424.09%_-214.9%_-235.88%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3100.68 1897.56">
        <g id="Group">
          <path d={svgPaths.p2abb9a00} fill="url(#paint0_linear_1_3292)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3292" x1="-1.44823" x2="3063.39" y1="1452.88" y2="663.974">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group161() {
  return (
    <div className="absolute inset-[-142.36%_-426.05%_-215.1%_-233.79%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3100.16 1884.71">
        <g id="Group">
          <path d={svgPaths.p8c35100} fill="url(#paint0_linear_1_3270)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3270" x1="-1.44788" x2="3060.34" y1="1443.04" y2="649.676">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group162() {
  return (
    <div className="absolute inset-[-139.06%_-429.07%_-215.28%_-231.71%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3103.96 1871.86">
        <g id="Group">
          <path d={svgPaths.p11a08200} fill="url(#paint0_linear_1_3187)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3187" x1="-1.44977" x2="3060.96" y1="1433.2" y2="633.253">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group163() {
  return (
    <div className="absolute inset-[-135.74%_-432.12%_-215.46%_-229.62%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3107.91 1858.95">
        <g id="Group">
          <path d={svgPaths.pc253000} fill="url(#paint0_linear_1_2990)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2990" x1="-1.45161" x2="3061.62" y1="1423.32" y2="616.61">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group164() {
  return (
    <div className="absolute inset-[-132.43%_-435.2%_-215.65%_-227.53%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3111.94 1846.1">
        <g id="Group">
          <path d={svgPaths.p3e591f00} fill="url(#paint0_linear_1_3160)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3160" x1="-1.45349" x2="3062.3" y1="1413.48" y2="599.922">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group165() {
  return (
    <div className="absolute inset-[-129.12%_-438.31%_-215.84%_-225.45%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3116.13 1833.25">
        <g id="Group">
          <path d={svgPaths.p2afc5b80} fill="url(#paint0_linear_1_3154)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3154" x1="-1.45545" x2="3063.02" y1="1403.64" y2="583.078">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group166() {
  return (
    <div className="absolute inset-[-125.81%_-441.44%_-216.04%_-223.36%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3120.39 1820.4">
        <g id="Group">
          <path d={svgPaths.p3d2a6590} fill="url(#paint0_linear_1_3178)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3178" x1="-1.45732" x2="3063.74" y1="1393.8" y2="566.128">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group167() {
  return (
    <div className="absolute inset-[-122.53%_-444.62%_-216.22%_-221.28%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3124.87 1807.64">
        <g id="Group">
          <path d={svgPaths.p225db7b8} fill="url(#paint0_linear_1_3142)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3142" x1="-1.45953" x2="3064.58" y1="1384.03" y2="549.089">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group168() {
  return (
    <div className="absolute inset-[-119.22%_-447.8%_-216.4%_-219.19%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3129.3 1794.77">
        <g id="Group">
          <path d={svgPaths.p15b2d890} fill="url(#paint0_linear_1_3181)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3181" x1="-1.46143" x2="3065.27" y1="1374.17" y2="531.863">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group169() {
  return (
    <div className="absolute inset-[-115.92%_-450.98%_-216.59%_-217.1%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3133.8 1781.95">
        <g id="Group">
          <path d={svgPaths.p23b47b00} fill="url(#paint0_linear_1_3133)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3133" x1="-1.4637" x2="3065.94" y1="1364.36" y2="514.591">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group170() {
  return (
    <div className="absolute inset-[-112.63%_-454.19%_-216.78%_-215.02%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3138.36 1769.17">
        <g id="Group">
          <path d={svgPaths.p1a255100} fill="url(#paint0_linear_1_3020)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3020" x1="-1.46567" x2="3066.58" y1="1354.58" y2="497.239">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group171() {
  return (
    <div className="absolute inset-[-109.33%_-457.42%_-216.97%_-212.93%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3143.05 1756.34">
        <g id="Group">
          <path d={svgPaths.p33569180} fill="url(#paint0_linear_1_3130)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3130" x1="-1.46802" x2="3067.23" y1="1344.75" y2="479.677">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group172() {
  return (
    <div className="absolute inset-[-107.49%_-460.64%_-217.16%_-210.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3147.67 1749.58">
        <g id="Group">
          <path d={svgPaths.p4b2f00} fill="url(#paint0_linear_1_3127)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3127" x1="-1.46995" x2="3069.32" y1="1339.57" y2="469.281">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group173() {
  return (
    <div className="absolute inset-[-106.91%_-463.88%_-217.34%_-208.76%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3152.36 1747.91">
        <g id="Group">
          <path d={svgPaths.p8f39580} fill="url(#paint0_linear_1_3124)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3124" x1="-1.47229" x2="3072.77" y1="1338.3" y2="464.9">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group174() {
  return (
    <div className="absolute inset-[-106.35%_-467.13%_-217.53%_-206.68%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3157.11 1746.39">
        <g id="Group">
          <path d={svgPaths.p11d0db80} fill="url(#paint0_linear_1_3117)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3117" x1="-1.47455" x2="3076.31" y1="1337.14" y2="460.653">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group175() {
  return (
    <div className="absolute inset-[-105.78%_-470.38%_-217.72%_-204.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3161.87 1744.83">
        <g id="Group">
          <path d={svgPaths.p36aea1f2} fill="url(#paint0_linear_1_3289)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3289" x1="-1.47681" x2="3079.83" y1="1335.94" y2="456.338">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group176() {
  return (
    <div className="absolute inset-[-105.23%_-473.65%_-217.91%_-202.5%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3166.71 1743.32">
        <g id="Group">
          <path d={svgPaths.p3aa0f280} fill="url(#paint0_linear_1_3111)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3111" x1="-1.47907" x2="3083.43" y1="1334.79" y2="452.052">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group177() {
  return (
    <div className="absolute inset-[-104.68%_-476.93%_-218.1%_-200.42%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.57 1741.84">
        <g id="Group">
          <path d={svgPaths.pe5de880} fill="url(#paint0_linear_1_3224)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3224" x1="-1.48134" x2="3087.05" y1="1333.65" y2="447.771">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group178() {
  return (
    <div className="absolute inset-[-104.13%_-480.21%_-218.28%_-198.33%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3176.45 1740.34">
        <g id="Group">
          <path d={svgPaths.p2a6aef00} fill="url(#paint0_linear_1_3249)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3249" x1="-1.48362" x2="3090.67" y1="1332.5" y2="443.447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group179() {
  return (
    <div className="absolute inset-[-103.59%_-483.5%_-218.47%_-196.24%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.35 1738.89">
        <g id="Group">
          <path d={svgPaths.p890e2f0} fill="url(#paint0_linear_1_3105)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3105" x1="-1.48591" x2="3094.31" y1="1331.39" y2="439.172">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group180() {
  return (
    <div className="absolute inset-[-103.05%_-486.8%_-218.66%_-194.16%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.3 1737.45">
        <g id="Group">
          <path d={svgPaths.p249d4900} fill="url(#paint0_linear_1_3163)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3163" x1="-1.48822" x2="3097.99" y1="1330.29" y2="434.877">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group181() {
  return (
    <div className="absolute inset-[-102.51%_-490.08%_-218.85%_-192.07%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.19 1735.99">
        <g id="Group">
          <path d={svgPaths.p1f89f00} fill="url(#paint0_linear_1_3099)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3099" x1="-1.49051" x2="3101.61" y1="1329.17" y2="430.587">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group182() {
  return (
    <div className="absolute inset-[-101.98%_-493.38%_-220.09%_-189.99%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3196.14 1738.91">
        <g id="Group">
          <path d={svgPaths.p20c2bf00} fill="url(#paint0_linear_1_3237)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3237" x1="-1.49282" x2="3106.48" y1="1331.41" y2="431.525">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group183() {
  return (
    <div className="absolute inset-[-101.45%_-496.68%_-222.72%_-187.9%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3201.08 1747.59">
        <g id="Group">
          <path d={svgPaths.p10601800} fill="url(#paint0_linear_1_2996)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2996" x1="-1.49513" x2="3112.93" y1="1338.05" y2="439.403">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group184() {
  return (
    <div className="absolute inset-[-100.9%_-499.99%_-225.36%_-185.81%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3206.06 1756.21">
        <g id="Group">
          <path d={svgPaths.p2cc24300} fill="url(#paint0_linear_1_3093)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3093" x1="-1.49746" x2="3119.39" y1="1344.66" y2="447.162">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group185() {
  return (
    <div className="absolute inset-[-100.38%_-503.3%_-228%_-183.73%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3211.07 1764.93">
        <g id="Group">
          <path d={svgPaths.p18341a80} fill="url(#paint0_linear_1_3087)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3087" x1="-1.49979" x2="3125.87" y1="1351.33" y2="455.016">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group186() {
  return (
    <div className="absolute inset-[-99.84%_-506.62%_-230.64%_-181.64%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3216.13 1773.58">
        <g id="Group">
          <path d={svgPaths.p20a7c840} fill="url(#paint0_linear_1_3081)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3081" x1="-1.50197" x2="3132.37" y1="1357.96" y2="462.755">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group187() {
  return (
    <div className="absolute inset-[-99.31%_-509.95%_-233.28%_-179.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3221.18 1782.3">
        <g id="Group">
          <path d={svgPaths.p37c7780} fill="url(#paint0_linear_1_3205)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3205" x1="-1.50451" x2="3138.86" y1="1364.63" y2="470.554">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group188() {
  return (
    <div className="absolute inset-[-98.8%_-513.23%_-235.92%_-177.47%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3226.06 1791.07">
        <g id="Group">
          <path d={svgPaths.p2395bd80} fill="url(#paint0_linear_1_3078)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3078" x1="-1.5068" x2="3145.22" y1="1371.34" y2="478.493">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group189() {
  return (
    <div className="absolute inset-[-97.34%_-510.06%_-234.55%_-179.7%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3222.21 1779.41">
        <g id="Group">
          <path d={svgPaths.p1892d700} fill="url(#paint0_linear_1_3096)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3096" x1="-1.50498" x2="3138.95" y1="1362.41" y2="466.579">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group190() {
  return (
    <div className="absolute inset-[-95.89%_-506.89%_-233.18%_-181.92%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3218.34 1767.79">
        <g id="Group">
          <path d={svgPaths.p73d80e0} fill="url(#paint0_linear_1_3108)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3108" x1="-1.50296" x2="3132.64" y1="1353.52" y2="454.694">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group191() {
  return (
    <div className="absolute inset-[-94.44%_-503.7%_-231.81%_-184.15%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3214.43 1756.17">
        <g id="Group">
          <path d={svgPaths.p17db6280} fill="url(#paint0_linear_1_3329)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3329" x1="-1.50127" x2="3126.26" y1="1344.62" y2="442.778">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group192() {
  return (
    <div className="absolute inset-[-93.01%_-500.56%_-230.44%_-186.37%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3210.7 1744.62">
        <g id="Group">
          <path d={svgPaths.p3b602e00} fill="url(#paint0_linear_1_3151)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3151" x1="-1.49962" x2="3120.02" y1="1335.78" y2="430.829">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group193() {
  return (
    <div className="absolute inset-[-91.57%_-497.44%_-229.08%_-188.6%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.04 1733.05">
        <g id="Group">
          <path d={svgPaths.p1bede891} fill="url(#paint0_linear_1_3314)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3314" x1="-1.49791" x2="3113.78" y1="1326.92" y2="418.785">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group194() {
  return (
    <div className="absolute inset-[-90.13%_-494.44%_-227.7%_-190.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3203.87 1721.46">
        <g id="Group">
          <path d={svgPaths.p278d5c00} fill="url(#paint0_linear_1_3075)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3075" x1="-1.49626" x2="3107.9" y1="1318.05" y2="406.432">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group195() {
  return (
    <div className="absolute inset-[-88.68%_-491.4%_-226.34%_-193.05%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3200.56 1709.88">
        <g id="Group">
          <path d={svgPaths.p31a46c00} fill="url(#paint0_linear_1_3064)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3064" x1="-1.49473" x2="3101.87" y1="1309.18" y2="394.118">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group196() {
  return (
    <div className="absolute inset-[-87.26%_-488.41%_-224.97%_-195.28%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3197.44 1698.36">
        <g id="Group">
          <path d={svgPaths.p105b1f10} fill="url(#paint0_linear_1_3050)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3050" x1="-1.49343" x2="3095.96" y1="1300.36" y2="381.739">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group197() {
  return (
    <div className="absolute inset-[-85.82%_-485.44%_-223.6%_-197.5%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3194.4 1686.79">
        <g id="Group">
          <path d={svgPaths.p203a4300} fill="url(#paint0_linear_1_3032)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3032" x1="-1.49201" x2="3090.06" y1="1291.5" y2="369.222">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group198() {
  return (
    <div className="absolute inset-[-84.39%_-482.51%_-222.23%_-199.73%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.53 1675.27">
        <g id="Group">
          <path d={svgPaths.p9ca8200} fill="url(#paint0_linear_1_3035)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3035" x1="-1.49067" x2="3084.26" y1="1282.68" y2="356.636">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group199() {
  return (
    <div className="absolute inset-[-82.96%_-479.63%_-220.86%_-201.95%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3188.85 1663.71">
        <g id="Group">
          <path d={svgPaths.p2149dc70} fill="url(#paint0_linear_1_3199)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3199" x1="-1.48941" x2="3078.56" y1="1273.83" y2="343.856">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group200() {
  return (
    <div className="absolute inset-[-81.54%_-476.78%_-219.49%_-204.18%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.31 1652.22">
        <g id="Group">
          <path d={svgPaths.p3b3e6200} fill="url(#paint0_linear_1_3026)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3026" x1="-1.48823" x2="3072.94" y1="1265.04" y2="331.048">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group201() {
  return (
    <div className="absolute inset-[-80.1%_-473.97%_-218.12%_-206.4%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3183.92 1640.65">
        <g id="Group">
          <path d={svgPaths.p9636280} fill="url(#paint0_linear_1_3221)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3221" x1="-1.48711" x2="3067.36" y1="1256.17" y2="318.007">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group202() {
  return (
    <div className="absolute inset-[-78.68%_-471.2%_-216.75%_-208.63%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.7 1629.16">
        <g id="Group">
          <path d={svgPaths.p321ceb80} fill="url(#paint0_linear_1_3072)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3072" x1="-1.48608" x2="3061.88" y1="1247.37" y2="304.933">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group203() {
  return (
    <div className="absolute inset-[-77.27%_-468.48%_-215.38%_-210.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3179.68 1617.69">
        <g id="Group">
          <path d={svgPaths.p1fd61280} fill="url(#paint0_linear_1_3023)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3023" x1="-1.48492" x2="3056.52" y1="1238.6" y2="291.743">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group204() {
  return (
    <div className="absolute inset-[-75.84%_-465.81%_-214.01%_-213.08%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3177.87 1606.19">
        <g id="Group">
          <path d={svgPaths.p3994c70} fill="url(#paint0_linear_1_3015)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3015" x1="-1.48429" x2="3051.24" y1="1229.79" y2="278.344">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group205() {
  return (
    <div className="absolute inset-[-74.44%_-463.19%_-212.64%_-215.3%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3176.28 1594.75">
        <g id="Group">
          <path d={svgPaths.p2f82d900} fill="url(#paint0_linear_1_3295)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3295" x1="-1.48354" x2="3046.1" y1="1221.03" y2="264.847">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group206() {
  return (
    <div className="absolute inset-[-73.03%_-460.62%_-211.27%_-217.53%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3174.84 1583.3">
        <g id="Group">
          <path d={svgPaths.p1d6b4500} fill="url(#paint0_linear_1_3067)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3067" x1="-1.48276" x2="3041.02" y1="1212.26" y2="251.208">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group207() {
  return (
    <div className="absolute inset-[-71.62%_-458.09%_-209.9%_-219.76%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3173.61 1571.86">
        <g id="Group">
          <path d={svgPaths.p3fd0c500} fill="url(#paint0_linear_1_3218)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3218" x1="-1.4823" x2="3036.03" y1="1203.51" y2="237.42">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group208() {
  return (
    <div className="absolute inset-[-70.24%_-455.62%_-208.53%_-221.98%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3172.62 1560.52">
        <g id="Group">
          <path d={svgPaths.p3e385300} fill="url(#paint0_linear_1_3041)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3041" x1="-1.48183" x2="3031.2" y1="1194.82" y2="223.566">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group209() {
  return (
    <div className="absolute inset-[-68.83%_-453.21%_-207.16%_-224.21%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.85 1549.08">
        <g id="Group">
          <path d={svgPaths.p140afc00} fill="url(#paint0_linear_1_3012)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3012" x1="-1.48148" x2="3026.43" y1="1186.06" y2="209.414">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group210() {
  return (
    <div className="absolute inset-[-67.45%_-450.86%_-205.79%_-226.43%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.35 1537.76">
        <g id="Group">
          <path d={svgPaths.p6f5cb80} fill="url(#paint0_linear_1_3090)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3090" x1="-1.48124" x2="3021.83" y1="1177.4" y2="195.203">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group211() {
  return (
    <div className="absolute inset-[-66.05%_-448.57%_-204.42%_-228.66%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.1 1526.35">
        <g id="Group">
          <path d={svgPaths.p3e70b400} fill="url(#paint0_linear_1_3009)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3009" x1="-1.4811" x2="3017.31" y1="1168.66" y2="180.683">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group212() {
  return (
    <div className="absolute inset-[-64.68%_-446.34%_-203.05%_-230.89%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.1 1515.05">
        <g id="Group">
          <path d={svgPaths.p2acffa00} fill="url(#paint0_linear_1_2999)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2999" x1="-1.48112" x2="3012.94" y1="1160" y2="166.098">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group213() {
  return (
    <div className="absolute inset-[-63.3%_-444.19%_-201.68%_-233.11%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.38 1503.73">
        <g id="Group">
          <path d={svgPaths.pc557c00} fill="url(#paint0_linear_1_2993)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2993" x1="-1.48125" x2="3008.69" y1="1151.34" y2="151.275">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group214() {
  return (
    <div className="absolute inset-[-61.94%_-442.11%_-200.31%_-235.34%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.97 1492.5">
        <g id="Group">
          <path d={svgPaths.p3c1ec100} fill="url(#paint0_linear_1_3240)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3240" x1="-1.48153" x2="3004.63" y1="1142.74" y2="136.32">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group215() {
  return (
    <div className="absolute inset-[-60.58%_-440.1%_-198.94%_-237.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3172.86 1481.25">
        <g id="Group">
          <path d={svgPaths.p2346f080} fill="url(#paint0_linear_1_3084)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3084" x1="-1.48195" x2="3000.69" y1="1134.13" y2="121.114">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group216() {
  return (
    <div className="absolute inset-[-59.24%_-438.18%_-197.57%_-239.79%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3174.09 1470.07">
        <g id="Group">
          <path d={svgPaths.p2fa9fc00} fill="url(#paint0_linear_1_3029)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3029" x1="-1.48252" x2="2996.93" y1="1125.57" y2="105.732">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group217() {
  return (
    <div className="absolute inset-[-57.9%_-436.34%_-196.2%_-242.01%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3175.69 1458.92">
        <g id="Group">
          <path d={svgPaths.p265b2800} fill="url(#paint0_linear_1_2987)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2987" x1="-1.48327" x2="2993.35" y1="1117.03" y2="90.1029">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group218() {
  return (
    <div className="absolute inset-[-56.57%_-434.55%_-194.83%_-244.24%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3177.47 1447.8">
        <g id="Group">
          <path d={svgPaths.p37c50a80} fill="url(#paint0_linear_1_3283)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3283" x1="-1.4841" x2="2989.82" y1="1108.52" y2="74.3456">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group219() {
  return (
    <div className="absolute inset-[-55.27%_-432.76%_-193.46%_-246.46%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3179.23 1436.79">
        <g id="Group">
          <path d={svgPaths.p35c2a00} fill="url(#paint0_linear_1_3175)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3175" x1="-1.48492" x2="2986.21" y1="1100.08" y2="58.6658">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group220() {
  return (
    <div className="absolute inset-[-53.96%_-430.97%_-192.09%_-248.69%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.02 1425.76">
        <g id="Group">
          <path d={svgPaths.p37b04600} fill="url(#paint0_linear_1_2984)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2984" x1="-1.48576" x2="2982.5" y1="1091.64" y2="42.8775">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group221() {
  return (
    <div className="absolute inset-[-52.68%_-429.18%_-190.72%_-250.91%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3182.78 1414.81">
        <g id="Group">
          <path d={svgPaths.p30fea280} fill="url(#paint0_linear_1_3301)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3301" x1="-1.48656" x2="2978.7" y1="1083.26" y2="27.1447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group222() {
  return (
    <div className="absolute inset-[-51.4%_-427.39%_-189.35%_-253.14%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3184.56 1403.9">
        <g id="Group">
          <path d={svgPaths.p1f2e0388} fill="url(#paint0_linear_1_2981)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2981" x1="-1.48741" x2="2974.8" y1="1074.91" y2="11.3877">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group223() {
  return (
    <div className="absolute inset-[-50.15%_-425.6%_-187.99%_-255.37%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.32 1393.12">
        <g id="Group">
          <path d={svgPaths.p2fc32100} fill="url(#paint0_linear_1_2978)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2978" x1="-1.48802" x2="2970.84" y1="1066.65" y2="-4.26403">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group224() {
  return (
    <div className="absolute inset-[-48.91%_-423.81%_-186.62%_-257.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3188.12 1382.36">
        <g id="Group">
          <path d={svgPaths.p34f0480} fill="url(#paint0_linear_1_2975)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2975" x1="-1.48892" x2="2966.8" y1="1058.41" y2="-19.9875">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group225() {
  return (
    <div className="absolute inset-[-47.69%_-422.02%_-185.25%_-259.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3189.88 1371.68">
        <g id="Group">
          <path d={svgPaths.p359a3e00} fill="url(#paint0_linear_1_2972)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2972" x1="-1.4899" x2="2962.64" y1="1050.23" y2="-35.6332">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group226() {
  return (
    <div className="absolute inset-[-46.51%_-420.22%_-183.88%_-262.04%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.65 1361.21">
        <g id="Group">
          <path d={svgPaths.p38c76980} fill="url(#paint0_linear_1_2969)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2969" x1="-1.49072" x2="2958.48" y1="1042.22" y2="-51.0723">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group227() {
  return (
    <div className="absolute inset-[-45.4%_-418.44%_-182.51%_-264.27%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3193.45 1350.96">
        <g id="Group">
          <path d={svgPaths.p9ce5500} fill="url(#paint0_linear_1_3038)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3038" x1="-1.49156" x2="2954.34" y1="1034.37" y2="-66.2949">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group228() {
  return (
    <div className="absolute inset-[-44.29%_-416.64%_-181.14%_-266.49%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3195.2 1340.76">
        <g id="Group">
          <path d={svgPaths.p16e4b880} fill="url(#paint0_linear_1_3145)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3145" x1="-1.4923" x2="2950.07" y1="1026.56" y2="-81.4844">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group229() {
  return (
    <div className="absolute inset-[-43.22%_-414.85%_-179.77%_-268.72%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3196.96 1330.71">
        <g id="Group">
          <path d={svgPaths.p11aeec00} fill="url(#paint0_linear_1_2962)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2962" x1="-1.4932" x2="2945.77" y1="1018.87" y2="-96.5295">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group230() {
  return (
    <div className="absolute inset-[-42.17%_-413.06%_-178.4%_-270.95%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3198.74 1320.73">
        <g id="Group">
          <path d={svgPaths.pd9cf160} fill="url(#paint0_linear_1_3114)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3114" x1="-1.49403" x2="2941.4" y1="1011.22" y2="-111.564">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group231() {
  return (
    <div className="absolute inset-[-41.13%_-411.27%_-177.03%_-273.17%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3200.51 1310.81">
        <g id="Group">
          <path d={svgPaths.p22b59800} fill="url(#paint0_linear_1_2959)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2959" x1="-1.49486" x2="2936.93" y1="1003.63" y2="-126.562">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group232() {
  return (
    <div className="absolute inset-[-40.13%_-409.48%_-175.66%_-275.4%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3202.29 1301.07">
        <g id="Group">
          <path d={svgPaths.p8f48d00} fill="url(#paint0_linear_1_2956)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2956" x1="-1.49569" x2="2932.45" y1="996.169" y2="-141.386">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group233() {
  return (
    <div className="absolute inset-[-39.15%_-407.68%_-174.29%_-277.62%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3204.04 1291.38">
        <g id="Group">
          <path d={svgPaths.p28ec9080} fill="url(#paint0_linear_1_3190)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3190" x1="-1.49634" x2="2927.87" y1="988.756" y2="-156.163">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group234() {
  return (
    <div className="absolute inset-[-38.22%_-405.89%_-172.92%_-279.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3205.83 1281.89">
        <g id="Group">
          <path d={svgPaths.p3ad53a00} fill="url(#paint0_linear_1_2953)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2953" x1="-1.49715" x2="2923.3" y1="981.484" y2="-170.761">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group235() {
  return (
    <div className="absolute inset-[-37.3%_-404.1%_-171.55%_-282.07%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.61 1272.48">
        <g id="Group">
          <path d={svgPaths.p1c047900} fill="url(#paint0_linear_1_2950)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2950" x1="-1.49818" x2="2918.66" y1="974.282" y2="-185.285">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group236() {
  return (
    <div className="absolute inset-[-36.43%_-402.31%_-170.18%_-284.3%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3209.38 1263.24">
        <g id="Group">
          <path d={svgPaths.p1cc7aa80} fill="url(#paint0_linear_1_2947)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2947" x1="-1.49901" x2="2914" y1="967.204" y2="-199.627">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group237() {
  return (
    <div className="absolute inset-[-35.58%_-400.53%_-168.81%_-286.52%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3211.17 1254.1">
        <g id="Group">
          <path d={svgPaths.p8a4bc00} fill="url(#paint0_linear_1_2944)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2944" x1="-1.49974" x2="2909.29" y1="960.207" y2="-213.879">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group238() {
  return (
    <div className="absolute inset-[-34.78%_-398.73%_-167.44%_-288.75%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3212.94 1245.12">
        <g id="Group">
          <path d={svgPaths.p3dfc2f00} fill="url(#paint0_linear_1_3044)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3044" x1="-1.50063" x2="2904.55" y1="953.337" y2="-227.94">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group239() {
  return (
    <div className="absolute inset-[-34.01%_-396.94%_-166.07%_-290.98%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3214.71 1236.34">
        <g id="Group">
          <path d={svgPaths.p3ab7fef0} fill="url(#paint0_linear_1_2941)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2941" x1="-1.50149" x2="2899.83" y1="946.612" y2="-241.779">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group240() {
  return (
    <div className="absolute inset-[-33.3%_-395.16%_-164.7%_-293.2%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3216.52 1227.75">
        <g id="Group">
          <path d={svgPaths.p1106c700} fill="url(#paint0_linear_1_2938)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2938" x1="-1.50233" x2="2895.14" y1="940.036" y2="-255.405">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group241() {
  return (
    <div className="absolute inset-[-33.2%_-393.36%_-163.33%_-295.43%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3218.24 1221.71">
        <g id="Group">
          <path d={svgPaths.p3650ddf0} fill="url(#paint0_linear_1_2935)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2935" x1="-1.50314" x2="2892.05" y1="935.406" y2="-265.314">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group242() {
  return (
    <div className="absolute inset-[-32.59%_-391.58%_-161.96%_-297.65%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3220.05 1213.56">
        <g id="Group">
          <path d={svgPaths.p461aa00} fill="url(#paint0_linear_1_2932)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2932" x1="-1.50399" x2="2887.48" y1="929.168" y2="-278.382">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group243() {
  return (
    <div className="absolute inset-[-32.02%_-389.78%_-160.59%_-299.88%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3221.8 1205.58">
        <g id="Group">
          <path d={svgPaths.p413e080} fill="url(#paint0_linear_1_2929)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2929" x1="-1.50481" x2="2882.89" y1="923.063" y2="-291.201">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group244() {
  return (
    <div className="absolute inset-[-31.48%_-387.99%_-159.22%_-302.1%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3223.57 1197.7">
        <g id="Group">
          <path d={svgPaths.p1b5ca600} fill="url(#paint0_linear_1_3252)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3252" x1="-1.50548" x2="2878.26" y1="917.025" y2="-303.946">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group245() {
  return (
    <div className="absolute inset-[-30.97%_-386.19%_-157.85%_-304.33%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3225.34 1189.96">
        <g id="Group">
          <path d={svgPaths.p13727c0} fill="url(#paint0_linear_1_2926)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2926" x1="-1.50646" x2="2873.63" y1="911.102" y2="-316.506">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group246() {
  return (
    <div className="absolute inset-[-30.17%_-384.4%_-156.48%_-306.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3227.12 1181.02">
        <g id="Group">
          <path d={svgPaths.p2ef0100} fill="url(#paint0_linear_1_2923)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2923" x1="-1.50717" x2="2868" y1="904.256" y2="-330.901">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group247() {
  return (
    <div className="absolute inset-[-29.86%_-382.62%_-155.11%_-308.78%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3228.91 1174.1">
        <g id="Group">
          <path d={svgPaths.p22e241c0} fill="url(#paint0_linear_1_2920)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2920" x1="-1.50812" x2="2863.79" y1="898.954" y2="-342.355">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group248() {
  return (
    <div className="absolute inset-[-29.64%_-380.82%_-153.74%_-311.01%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3230.67 1167.55">
        <g id="Group">
          <path d={svgPaths.p2715c480} fill="url(#paint0_linear_1_2917)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2917" x1="-1.50895" x2="2859.77" y1="893.944" y2="-353.249">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group249() {
  return (
    <div className="absolute inset-[-29.47%_-379.04%_-152.37%_-313.23%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3232.47 1161.18">
        <g id="Group">
          <path d={svgPaths.p10e14600} fill="url(#paint0_linear_1_2914)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2914" x1="-1.50979" x2="2855.83" y1="889.064" y2="-363.946">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group126() {
  return (
    <div className="absolute contents inset-[-254.41%_-513.23%_-235.92%_-313.23%] mix-blend-luminosity" data-name="Group">
      <Group127 />
      <Group128 />
      <Group129 />
      <Group130 />
      <Group131 />
      <Group132 />
      <Group133 />
      <Group134 />
      <Group135 />
      <Group136 />
      <Group137 />
      <Group138 />
      <Group139 />
      <Group140 />
      <Group141 />
      <Group142 />
      <Group143 />
      <Group144 />
      <Group145 />
      <Group146 />
      <Group147 />
      <Group148 />
      <Group149 />
      <Group150 />
      <Group151 />
      <Group152 />
      <Group153 />
      <Group154 />
      <Group155 />
      <Group156 />
      <Group157 />
      <Group158 />
      <Group159 />
      <Group160 />
      <Group161 />
      <Group162 />
      <Group163 />
      <Group164 />
      <Group165 />
      <Group166 />
      <Group167 />
      <Group168 />
      <Group169 />
      <Group170 />
      <Group171 />
      <Group172 />
      <Group173 />
      <Group174 />
      <Group175 />
      <Group176 />
      <Group177 />
      <Group178 />
      <Group179 />
      <Group180 />
      <Group181 />
      <Group182 />
      <Group183 />
      <Group184 />
      <Group185 />
      <Group186 />
      <Group187 />
      <Group188 />
      <Group189 />
      <Group190 />
      <Group191 />
      <Group192 />
      <Group193 />
      <Group194 />
      <Group195 />
      <Group196 />
      <Group197 />
      <Group198 />
      <Group199 />
      <Group200 />
      <Group201 />
      <Group202 />
      <Group203 />
      <Group204 />
      <Group205 />
      <Group206 />
      <Group207 />
      <Group208 />
      <Group209 />
      <Group210 />
      <Group211 />
      <Group212 />
      <Group213 />
      <Group214 />
      <Group215 />
      <Group216 />
      <Group217 />
      <Group218 />
      <Group219 />
      <Group220 />
      <Group221 />
      <Group222 />
      <Group223 />
      <Group224 />
      <Group225 />
      <Group226 />
      <Group227 />
      <Group228 />
      <Group229 />
      <Group230 />
      <Group231 />
      <Group232 />
      <Group233 />
      <Group234 />
      <Group235 />
      <Group236 />
      <Group237 />
      <Group238 />
      <Group239 />
      <Group240 />
      <Group241 />
      <Group242 />
      <Group243 />
      <Group244 />
      <Group245 />
      <Group246 />
      <Group247 />
      <Group248 />
      <Group249 />
    </div>
  );
}

function Group250() {
  return (
    <div className="h-[46px] relative w-[45.99px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.9898 45.9998">
        <g id="Group">
          <path d={svgPaths.p36d58180} fill="var(--fill-0, #FBFBFB)" id="Vector" />
          <path d={svgPaths.pa0f9e00} fill="var(--fill-0, #FBFBFB)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame77() {
  return (
    <div className="absolute bottom-0 content-stretch flex items-center left-0 overflow-clip px-[24px] w-[408px]">
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="NUM cards">
        <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[64px] tracking-[3.2px]">2</p>
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <Group250 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col font-['Montserrat:Black',sans-serif] items-start justify-center not-italic relative shrink-0 text-[#fbfbfb] text-[24px] tracking-[1.2px]">
      <p className="leading-[1.5] relative shrink-0">DISEÑO PARA</p>
      <p className="leading-[0] relative shrink-0">
        <span className="leading-[1.5]">{`EL `}</span>
        <span className="leading-[1.5] text-[#63cc63]">USUARIO</span>
      </p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame59 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px] w-full whitespace-pre-wrap">Diseñamos experiencias pensadas para personas reales.</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px] w-full whitespace-pre-wrap">Creamos interfaces claras, usables y alineadas a tu producto, priorizando la experiencia de uso y la toma de decisiones correctas.</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame24 />
      <Frame46 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
      <div className="content-stretch flex flex-col gap-[40px] items-start p-[32px] relative size-full">
        <Frame45 />
        <Frame66 />
      </div>
    </div>
  );
}

function Group252() {
  return (
    <div className="absolute inset-[-254.41%_-378.39%_-208.7%_-410.11%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3625.07 2320.01">
        <g id="Group">
          <path d={svgPaths.p303a4c00} fill="url(#paint0_linear_1_3157)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3157" x1="-1.69314" x2="3600.64" y1="1776.33" y2="889.647">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group253() {
  return (
    <div className="absolute inset-[-251.21%_-376.23%_-208.89%_-408.02%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3607.75 2307.6">
        <g id="Group">
          <path d={svgPaths.pc1a0b00} fill="url(#paint0_linear_1_3261)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3261" x1="-1.68507" x2="3583.2" y1="1766.83" y2="883.934">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group254() {
  return (
    <div className="absolute inset-[-247.95%_-374.06%_-209.07%_-405.94%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3590.38 2294.94">
        <g id="Group">
          <path d={svgPaths.pad5cb80} fill="url(#paint0_linear_1_3208)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3208" x1="-1.67696" x2="3565.68" y1="1757.14" y2="877.963">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group255() {
  return (
    <div className="absolute inset-[-244.69%_-371.9%_-209.26%_-403.85%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3573.08 2282.26">
        <g id="Group">
          <path d={svgPaths.p3b769e40} fill="url(#paint0_linear_1_3326)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3326" x1="-1.66888" x2="3548.21" y1="1747.43" y2="871.94">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group256() {
  return (
    <div className="absolute inset-[-241.42%_-369.75%_-209.44%_-401.76%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3555.77 2269.57">
        <g id="Group">
          <path d={svgPaths.p21cf1800} fill="url(#paint0_linear_1_3102)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3102" x1="-1.66079" x2="3530.73" y1="1737.71" y2="865.911">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group257() {
  return (
    <div className="absolute inset-[-238.14%_-367.6%_-209.65%_-399.68%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3538.5 2256.89">
        <g id="Group">
          <path d={svgPaths.p25481272} fill="url(#paint0_linear_1_3047)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3047" x1="-1.65272" x2="3513.28" y1="1728" y2="859.876">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group258() {
  return (
    <div className="absolute inset-[-234.87%_-365.46%_-209.83%_-397.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3521.25 2244.18">
        <g id="Group">
          <path d={svgPaths.p2bb67680} fill="url(#paint0_linear_1_3273)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3273" x1="-1.64467" x2="3495.85" y1="1718.27" y2="853.798">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group259() {
  return (
    <div className="absolute inset-[-231.6%_-363.36%_-210.01%_-395.51%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3504.16 2231.45">
        <g id="Group">
          <path d={svgPaths.p39d37b00} fill="url(#paint0_linear_1_3169)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3169" x1="-1.63669" x2="3478.55" y1="1708.52" y2="847.611">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group260() {
  return (
    <div className="absolute inset-[-228.32%_-361.23%_-210.19%_-393.42%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3486.97 2218.69">
        <g id="Group">
          <path d={svgPaths.p1ae7ef00} fill="url(#paint0_linear_1_3304)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3304" x1="-1.62866" x2="3461.16" y1="1698.75" y2="841.447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group261() {
  return (
    <div className="absolute inset-[-225.04%_-359.12%_-210.39%_-391.33%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3469.84 2205.96">
        <g id="Group">
          <path d={svgPaths.p6177b00} fill="url(#paint0_linear_1_3298)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3298" x1="-1.62063" x2="3443.83" y1="1689.01" y2="835.286">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group262() {
  return (
    <div className="absolute inset-[-221.75%_-357.02%_-210.58%_-389.25%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3452.76 2193.18">
        <g id="Group">
          <path d={svgPaths.p2d562f00} fill="url(#paint0_linear_1_3061)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3061" x1="-1.61268" x2="3426.53" y1="1679.22" y2="829.043">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group263() {
  return (
    <div className="absolute inset-[-218.46%_-354.93%_-210.77%_-387.16%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3435.72 2180.42">
        <g id="Group">
          <path d={svgPaths.pc4c6b80} fill="url(#paint0_linear_1_3246)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3246" x1="-1.60472" x2="3409.26" y1="1669.45" y2="822.812">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group264() {
  return (
    <div className="absolute inset-[-215.18%_-352.8%_-210.95%_-385.08%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3418.52 2167.63">
        <g id="Group">
          <path d={svgPaths.p109bbbc0} fill="url(#paint0_linear_1_3264)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3264" x1="-1.59669" x2="3391.86" y1="1659.66" y2="816.614">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group265() {
  return (
    <div className="absolute inset-[-211.89%_-350.77%_-211.14%_-382.99%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3401.74 2154.86">
        <g id="Group">
          <path d={svgPaths.p3e2dde80} fill="url(#paint0_linear_1_3320)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3320" x1="-1.58885" x2="3374.82" y1="1649.88" y2="810.234">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group266() {
  return (
    <div className="absolute inset-[-208.59%_-348.68%_-211.33%_-380.9%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3384.73 2142.05">
        <g id="Group">
          <path d={svgPaths.p32d2a500} fill="url(#paint0_linear_1_3276)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3276" x1="-1.5809" x2="3357.57" y1="1640.07" y2="803.931">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group267() {
  return (
    <div className="absolute inset-[-205.27%_-346.68%_-211.53%_-378.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3368.02 2129.2">
        <g id="Group">
          <path d={svgPaths.pec99240} fill="url(#paint0_linear_1_3323)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3323" x1="-1.5731" x2="3340.59" y1="1630.24" y2="797.432">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group268() {
  return (
    <div className="absolute inset-[-201.99%_-344.68%_-211.71%_-376.73%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3351.35 2116.42">
        <g id="Group">
          <path d={svgPaths.p251be440} fill="url(#paint0_linear_1_3166)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3166" x1="-1.56531" x2="3323.63" y1="1620.45" y2="790.989">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group269() {
  return (
    <div className="absolute inset-[-198.67%_-342.7%_-211.91%_-374.65%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3334.76 2103.56">
        <g id="Group">
          <path d={svgPaths.p24c22c00} fill="url(#paint0_linear_1_3334)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3334" x1="-1.55756" x2="3306.74" y1="1610.6" y2="784.429">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group270() {
  return (
    <div className="absolute inset-[-195.37%_-340.76%_-212.08%_-372.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3318.36 2090.67">
        <g id="Group">
          <path d={svgPaths.p35480980} fill="url(#paint0_linear_1_3148)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3148" x1="-1.5499" x2="3290.01" y1="1600.73" y2="777.738">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group271() {
  return (
    <div className="absolute inset-[-192.06%_-338.83%_-212.27%_-370.47%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3301.95 2077.81">
        <g id="Group">
          <path d={svgPaths.p21690f80} fill="url(#paint0_linear_1_3267)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3267" x1="-1.54218" x2="3273.27" y1="1590.89" y2="771.092">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group272() {
  return (
    <div className="absolute inset-[-188.76%_-336.94%_-212.46%_-368.39%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3285.72 2065.01">
        <g id="Group">
          <path d={svgPaths.p16f0ff80} fill="url(#paint0_linear_1_3255)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3255" x1="-1.53466" x2="3256.7" y1="1581.09" y2="764.417">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group273() {
  return (
    <div className="absolute inset-[-185.45%_-335.11%_-212.65%_-366.3%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3269.76 2052.16">
        <g id="Group">
          <path d={svgPaths.p3c904580} fill="url(#paint0_linear_1_3243)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3243" x1="-1.5272" x2="3240.35" y1="1571.25" y2="757.558">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group274() {
  return (
    <div className="absolute inset-[-182.13%_-333.31%_-212.84%_-364.22%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3253.91 2039.29">
        <g id="Group">
          <path d={svgPaths.p31ab500} fill="url(#paint0_linear_1_3258)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3258" x1="-1.51977" x2="3224.1" y1="1561.39" y2="750.621">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group275() {
  return (
    <div className="absolute inset-[-178.83%_-331.55%_-213.02%_-362.13%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3238.21 2026.43">
        <g id="Group">
          <path d={svgPaths.p1de29880} fill="url(#paint0_linear_1_3193)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3193" x1="-1.51247" x2="3207.97" y1="1551.55" y2="743.634">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group276() {
  return (
    <div className="absolute inset-[-175.55%_-329.85%_-213.21%_-360.04%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3222.78 2013.71">
        <g id="Group">
          <path d={svgPaths.p20826680} fill="url(#paint0_linear_1_3234)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3234" x1="-1.50526" x2="3192.11" y1="1541.81" y2="736.665">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group277() {
  return (
    <div className="absolute inset-[-172.2%_-328.24%_-213.4%_-357.96%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.7 2000.65">
        <g id="Group">
          <path d={svgPaths.p35bc9900} fill="url(#paint0_linear_1_3227)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3227" x1="-1.49822" x2="3176.48" y1="1531.81" y2="729.151">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group278() {
  return (
    <div className="absolute inset-[-168.88%_-326.68%_-213.58%_-355.87%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3192.83 1987.76">
        <g id="Group">
          <path d={svgPaths.p30d89f70} fill="url(#paint0_linear_1_3172)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3172" x1="-1.49127" x2="3161.07" y1="1521.94" y2="721.721">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group279() {
  return (
    <div className="absolute inset-[-165.56%_-325.21%_-213.77%_-353.79%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3178.32 1974.85">
        <g id="Group">
          <path d={svgPaths.p14645332} fill="url(#paint0_linear_1_3307)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3307" x1="-1.48449" x2="3145.95" y1="1512.05" y2="714.1">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group280() {
  return (
    <div className="absolute inset-[-162.25%_-323.86%_-213.97%_-351.7%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3164.28 1962.03">
        <g id="Group">
          <path d={svgPaths.pc662a00} fill="url(#paint0_linear_1_3211)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3211" x1="-1.47786" x2="3131.27" y1="1502.24" y2="706.356">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group281() {
  return (
    <div className="absolute inset-[-158.93%_-322.61%_-214.15%_-349.61%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3150.66 1949.11">
        <g id="Group">
          <path d={svgPaths.p1cc84000} fill="url(#paint0_linear_1_3202)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3202" x1="-1.47158" x2="3116.92" y1="1492.35" y2="698.283">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group282() {
  return (
    <div className="absolute inset-[-155.63%_-321.46%_-214.34%_-347.53%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3137.49 1936.28">
        <g id="Group">
          <path d={svgPaths.p2399a680} fill="url(#paint0_linear_1_3196)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3196" x1="-1.46543" x2="3102.97" y1="1482.53" y2="690.107">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group283() {
  return (
    <div className="absolute inset-[-152.3%_-320.41%_-214.53%_-345.44%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3124.68 1923.35">
        <g id="Group">
          <path d={svgPaths.p10b9f600} fill="url(#paint0_linear_1_3184)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3184" x1="-1.45944" x2="3089.31" y1="1472.63" y2="681.637">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group284() {
  return (
    <div className="absolute inset-[-148.99%_-319.49%_-214.71%_-343.36%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3112.43 1910.47">
        <g id="Group">
          <path d={svgPaths.p198c6e00} fill="url(#paint0_linear_1_3286)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3286" x1="-1.45372" x2="3076.15" y1="1462.76" y2="672.936">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group285() {
  return (
    <div className="absolute inset-[-145.67%_-318.7%_-214.9%_-341.27%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3100.68 1897.56">
        <g id="Group">
          <path d={svgPaths.p2abb9a00} fill="url(#paint0_linear_1_3292)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3292" x1="-1.44823" x2="3063.39" y1="1452.88" y2="663.974">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group286() {
  return (
    <div className="absolute inset-[-142.36%_-320.66%_-215.1%_-339.18%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3100.16 1884.71">
        <g id="Group">
          <path d={svgPaths.p8c35100} fill="url(#paint0_linear_1_3270)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3270" x1="-1.44788" x2="3060.34" y1="1443.04" y2="649.676">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group287() {
  return (
    <div className="absolute inset-[-139.06%_-323.68%_-215.28%_-337.1%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3103.96 1871.86">
        <g id="Group">
          <path d={svgPaths.p11a08200} fill="url(#paint0_linear_1_3187)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3187" x1="-1.44977" x2="3060.96" y1="1433.2" y2="633.253">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group288() {
  return (
    <div className="absolute inset-[-135.74%_-326.73%_-215.46%_-335.01%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3107.91 1858.95">
        <g id="Group">
          <path d={svgPaths.pc253000} fill="url(#paint0_linear_1_2990)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2990" x1="-1.45161" x2="3061.62" y1="1423.32" y2="616.61">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group289() {
  return (
    <div className="absolute inset-[-132.43%_-329.81%_-215.65%_-332.93%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3111.94 1846.1">
        <g id="Group">
          <path d={svgPaths.p3e591f00} fill="url(#paint0_linear_1_3160)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3160" x1="-1.45349" x2="3062.3" y1="1413.48" y2="599.922">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group290() {
  return (
    <div className="absolute inset-[-129.12%_-332.92%_-215.84%_-330.84%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3116.13 1833.25">
        <g id="Group">
          <path d={svgPaths.p2afc5b80} fill="url(#paint0_linear_1_3154)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3154" x1="-1.45545" x2="3063.02" y1="1403.64" y2="583.078">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group291() {
  return (
    <div className="absolute inset-[-125.81%_-336.05%_-216.04%_-328.75%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3120.39 1820.4">
        <g id="Group">
          <path d={svgPaths.p3d2a6590} fill="url(#paint0_linear_1_3178)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3178" x1="-1.45732" x2="3063.74" y1="1393.8" y2="566.128">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group292() {
  return (
    <div className="absolute inset-[-122.53%_-339.23%_-216.22%_-326.67%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3124.87 1807.64">
        <g id="Group">
          <path d={svgPaths.p225db7b8} fill="url(#paint0_linear_1_3142)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3142" x1="-1.45953" x2="3064.58" y1="1384.03" y2="549.089">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group293() {
  return (
    <div className="absolute inset-[-119.22%_-342.4%_-216.4%_-324.58%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3129.3 1794.77">
        <g id="Group">
          <path d={svgPaths.p15b2d890} fill="url(#paint0_linear_1_3181)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3181" x1="-1.46143" x2="3065.27" y1="1374.17" y2="531.863">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group294() {
  return (
    <div className="absolute inset-[-115.92%_-345.59%_-216.59%_-322.5%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3133.8 1781.95">
        <g id="Group">
          <path d={svgPaths.p23b47b00} fill="url(#paint0_linear_1_3133)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3133" x1="-1.4637" x2="3065.94" y1="1364.36" y2="514.591">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group295() {
  return (
    <div className="absolute inset-[-112.63%_-348.8%_-216.78%_-320.41%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3138.36 1769.17">
        <g id="Group">
          <path d={svgPaths.p1a255100} fill="url(#paint0_linear_1_3020)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3020" x1="-1.46567" x2="3066.58" y1="1354.58" y2="497.239">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group296() {
  return (
    <div className="absolute inset-[-109.33%_-352.03%_-216.97%_-318.32%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3143.05 1756.34">
        <g id="Group">
          <path d={svgPaths.p33569180} fill="url(#paint0_linear_1_3130)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3130" x1="-1.46802" x2="3067.23" y1="1344.75" y2="479.677">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group297() {
  return (
    <div className="absolute inset-[-107.49%_-355.25%_-217.16%_-316.24%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3147.67 1749.58">
        <g id="Group">
          <path d={svgPaths.p4b2f00} fill="url(#paint0_linear_1_3127)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3127" x1="-1.46995" x2="3069.32" y1="1339.57" y2="469.281">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group298() {
  return (
    <div className="absolute inset-[-106.91%_-358.48%_-217.34%_-314.15%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3152.36 1747.91">
        <g id="Group">
          <path d={svgPaths.p8f39580} fill="url(#paint0_linear_1_3124)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3124" x1="-1.47229" x2="3072.77" y1="1338.3" y2="464.9">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group299() {
  return (
    <div className="absolute inset-[-106.35%_-361.73%_-217.53%_-312.07%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3157.11 1746.39">
        <g id="Group">
          <path d={svgPaths.p11d0db80} fill="url(#paint0_linear_1_3117)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3117" x1="-1.47455" x2="3076.31" y1="1337.14" y2="460.653">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group300() {
  return (
    <div className="absolute inset-[-105.78%_-364.99%_-217.72%_-309.98%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3161.87 1744.83">
        <g id="Group">
          <path d={svgPaths.p36aea1f2} fill="url(#paint0_linear_1_3289)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3289" x1="-1.47681" x2="3079.83" y1="1335.94" y2="456.338">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group301() {
  return (
    <div className="absolute inset-[-105.23%_-368.26%_-217.91%_-307.89%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3166.71 1743.32">
        <g id="Group">
          <path d={svgPaths.p3aa0f280} fill="url(#paint0_linear_1_3111)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3111" x1="-1.47907" x2="3083.43" y1="1334.79" y2="452.052">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group302() {
  return (
    <div className="absolute inset-[-104.68%_-371.54%_-218.1%_-305.81%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.57 1741.84">
        <g id="Group">
          <path d={svgPaths.pe5de880} fill="url(#paint0_linear_1_3224)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3224" x1="-1.48134" x2="3087.05" y1="1333.65" y2="447.771">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group303() {
  return (
    <div className="absolute inset-[-104.13%_-374.82%_-218.28%_-303.72%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3176.45 1740.34">
        <g id="Group">
          <path d={svgPaths.p2a6aef00} fill="url(#paint0_linear_1_3249)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3249" x1="-1.48362" x2="3090.67" y1="1332.5" y2="443.447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group304() {
  return (
    <div className="absolute inset-[-103.59%_-378.11%_-218.47%_-301.64%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.35 1738.89">
        <g id="Group">
          <path d={svgPaths.p890e2f0} fill="url(#paint0_linear_1_3105)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3105" x1="-1.48591" x2="3094.31" y1="1331.39" y2="439.172">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group305() {
  return (
    <div className="absolute inset-[-103.05%_-381.41%_-218.66%_-299.55%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.3 1737.45">
        <g id="Group">
          <path d={svgPaths.p249d4900} fill="url(#paint0_linear_1_3163)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3163" x1="-1.48822" x2="3097.99" y1="1330.29" y2="434.877">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group306() {
  return (
    <div className="absolute inset-[-102.51%_-384.69%_-218.85%_-297.46%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.19 1735.99">
        <g id="Group">
          <path d={svgPaths.p1f89f00} fill="url(#paint0_linear_1_3099)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3099" x1="-1.49051" x2="3101.61" y1="1329.17" y2="430.587">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group307() {
  return (
    <div className="absolute inset-[-101.98%_-387.99%_-220.09%_-295.38%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3196.14 1738.91">
        <g id="Group">
          <path d={svgPaths.p20c2bf00} fill="url(#paint0_linear_1_3237)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3237" x1="-1.49282" x2="3106.48" y1="1331.41" y2="431.525">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group308() {
  return (
    <div className="absolute inset-[-101.45%_-391.28%_-222.72%_-293.29%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3201.08 1747.59">
        <g id="Group">
          <path d={svgPaths.p10601800} fill="url(#paint0_linear_1_2996)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2996" x1="-1.49513" x2="3112.93" y1="1338.05" y2="439.403">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group309() {
  return (
    <div className="absolute inset-[-100.9%_-394.59%_-225.36%_-291.21%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3206.06 1756.21">
        <g id="Group">
          <path d={svgPaths.p2cc24300} fill="url(#paint0_linear_1_3093)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3093" x1="-1.49746" x2="3119.39" y1="1344.66" y2="447.162">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group310() {
  return (
    <div className="absolute inset-[-100.38%_-397.91%_-228%_-289.12%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3211.07 1764.93">
        <g id="Group">
          <path d={svgPaths.p18341a80} fill="url(#paint0_linear_1_3087)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3087" x1="-1.49979" x2="3125.87" y1="1351.33" y2="455.016">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group311() {
  return (
    <div className="absolute inset-[-99.84%_-401.23%_-230.64%_-287.04%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3216.13 1773.58">
        <g id="Group">
          <path d={svgPaths.p20a7c840} fill="url(#paint0_linear_1_3081)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3081" x1="-1.50197" x2="3132.37" y1="1357.96" y2="462.755">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group312() {
  return (
    <div className="absolute inset-[-99.31%_-404.56%_-233.28%_-284.95%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3221.18 1782.3">
        <g id="Group">
          <path d={svgPaths.p37c7780} fill="url(#paint0_linear_1_3205)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3205" x1="-1.50451" x2="3138.86" y1="1364.63" y2="470.554">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group313() {
  return (
    <div className="absolute inset-[-98.8%_-407.84%_-235.92%_-282.86%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3226.06 1791.07">
        <g id="Group">
          <path d={svgPaths.p2395bd80} fill="url(#paint0_linear_1_3078)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3078" x1="-1.5068" x2="3145.22" y1="1371.34" y2="478.493">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group314() {
  return (
    <div className="absolute inset-[-97.34%_-404.67%_-234.55%_-285.09%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3222.21 1779.41">
        <g id="Group">
          <path d={svgPaths.p1892d700} fill="url(#paint0_linear_1_3096)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3096" x1="-1.50498" x2="3138.95" y1="1362.41" y2="466.579">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group315() {
  return (
    <div className="absolute inset-[-95.89%_-401.49%_-233.18%_-287.31%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3218.34 1767.79">
        <g id="Group">
          <path d={svgPaths.p73d80e0} fill="url(#paint0_linear_1_3108)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3108" x1="-1.50296" x2="3132.64" y1="1353.52" y2="454.694">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group316() {
  return (
    <div className="absolute inset-[-94.44%_-398.31%_-231.81%_-289.54%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3214.43 1756.17">
        <g id="Group">
          <path d={svgPaths.p17db6280} fill="url(#paint0_linear_1_3329)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3329" x1="-1.50127" x2="3126.26" y1="1344.62" y2="442.778">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group317() {
  return (
    <div className="absolute inset-[-93.01%_-395.17%_-230.44%_-291.77%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3210.7 1744.62">
        <g id="Group">
          <path d={svgPaths.p3b602e00} fill="url(#paint0_linear_1_3151)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3151" x1="-1.49962" x2="3120.02" y1="1335.78" y2="430.829">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group318() {
  return (
    <div className="absolute inset-[-91.57%_-392.05%_-229.08%_-293.99%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.04 1733.05">
        <g id="Group">
          <path d={svgPaths.p1bede891} fill="url(#paint0_linear_1_3314)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3314" x1="-1.49791" x2="3113.78" y1="1326.92" y2="418.785">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group319() {
  return (
    <div className="absolute inset-[-90.13%_-389.05%_-227.7%_-296.22%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3203.87 1721.46">
        <g id="Group">
          <path d={svgPaths.p278d5c00} fill="url(#paint0_linear_1_3075)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3075" x1="-1.49626" x2="3107.9" y1="1318.05" y2="406.432">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group320() {
  return (
    <div className="absolute inset-[-88.68%_-386.01%_-226.34%_-298.44%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3200.56 1709.88">
        <g id="Group">
          <path d={svgPaths.p31a46c00} fill="url(#paint0_linear_1_3064)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3064" x1="-1.49473" x2="3101.87" y1="1309.18" y2="394.118">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group321() {
  return (
    <div className="absolute inset-[-87.26%_-383.02%_-224.97%_-300.67%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3197.44 1698.36">
        <g id="Group">
          <path d={svgPaths.p105b1f10} fill="url(#paint0_linear_1_3050)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3050" x1="-1.49343" x2="3095.96" y1="1300.36" y2="381.739">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group322() {
  return (
    <div className="absolute inset-[-85.82%_-380.05%_-223.6%_-302.89%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3194.4 1686.79">
        <g id="Group">
          <path d={svgPaths.p203a4300} fill="url(#paint0_linear_1_3032)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3032" x1="-1.49201" x2="3090.06" y1="1291.5" y2="369.222">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group323() {
  return (
    <div className="absolute inset-[-84.39%_-377.12%_-222.23%_-305.12%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.53 1675.27">
        <g id="Group">
          <path d={svgPaths.p9ca8200} fill="url(#paint0_linear_1_3035)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3035" x1="-1.49067" x2="3084.26" y1="1282.68" y2="356.636">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group324() {
  return (
    <div className="absolute inset-[-82.96%_-374.24%_-220.86%_-307.34%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3188.85 1663.71">
        <g id="Group">
          <path d={svgPaths.p2149dc70} fill="url(#paint0_linear_1_3199)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3199" x1="-1.48941" x2="3078.56" y1="1273.83" y2="343.856">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group325() {
  return (
    <div className="absolute inset-[-81.54%_-371.39%_-219.49%_-309.57%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.31 1652.22">
        <g id="Group">
          <path d={svgPaths.p3b3e6200} fill="url(#paint0_linear_1_3026)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3026" x1="-1.48823" x2="3072.94" y1="1265.04" y2="331.048">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group326() {
  return (
    <div className="absolute inset-[-80.1%_-368.58%_-218.12%_-311.8%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3183.92 1640.65">
        <g id="Group">
          <path d={svgPaths.p9636280} fill="url(#paint0_linear_1_3221)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3221" x1="-1.48711" x2="3067.36" y1="1256.17" y2="318.007">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group327() {
  return (
    <div className="absolute inset-[-78.68%_-365.81%_-216.75%_-314.02%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.7 1629.16">
        <g id="Group">
          <path d={svgPaths.p321ceb80} fill="url(#paint0_linear_1_3072)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3072" x1="-1.48608" x2="3061.88" y1="1247.37" y2="304.933">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group328() {
  return (
    <div className="absolute inset-[-77.27%_-363.09%_-215.38%_-316.25%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3179.68 1617.69">
        <g id="Group">
          <path d={svgPaths.p1fd61280} fill="url(#paint0_linear_1_3023)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3023" x1="-1.48492" x2="3056.52" y1="1238.6" y2="291.743">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group329() {
  return (
    <div className="absolute inset-[-75.84%_-360.42%_-214.01%_-318.47%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3177.87 1606.19">
        <g id="Group">
          <path d={svgPaths.p3994c70} fill="url(#paint0_linear_1_3015)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3015" x1="-1.48429" x2="3051.24" y1="1229.79" y2="278.344">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group330() {
  return (
    <div className="absolute inset-[-74.44%_-357.8%_-212.64%_-320.7%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3176.28 1594.75">
        <g id="Group">
          <path d={svgPaths.p2f82d900} fill="url(#paint0_linear_1_3295)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3295" x1="-1.48354" x2="3046.1" y1="1221.03" y2="264.847">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group331() {
  return (
    <div className="absolute inset-[-73.03%_-355.22%_-211.27%_-322.92%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3174.84 1583.3">
        <g id="Group">
          <path d={svgPaths.p1d6b4500} fill="url(#paint0_linear_1_3067)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3067" x1="-1.48276" x2="3041.02" y1="1212.26" y2="251.208">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group332() {
  return (
    <div className="absolute inset-[-71.62%_-352.7%_-209.9%_-325.15%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3173.61 1571.86">
        <g id="Group">
          <path d={svgPaths.p3fd0c500} fill="url(#paint0_linear_1_3218)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3218" x1="-1.4823" x2="3036.03" y1="1203.51" y2="237.42">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group333() {
  return (
    <div className="absolute inset-[-70.24%_-350.23%_-208.53%_-327.38%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3172.62 1560.52">
        <g id="Group">
          <path d={svgPaths.p3e385300} fill="url(#paint0_linear_1_3041)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3041" x1="-1.48183" x2="3031.2" y1="1194.82" y2="223.566">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group334() {
  return (
    <div className="absolute inset-[-68.83%_-347.82%_-207.16%_-329.6%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.85 1549.08">
        <g id="Group">
          <path d={svgPaths.p140afc00} fill="url(#paint0_linear_1_3012)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3012" x1="-1.48148" x2="3026.43" y1="1186.06" y2="209.414">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group335() {
  return (
    <div className="absolute inset-[-67.45%_-345.47%_-205.79%_-331.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.35 1537.76">
        <g id="Group">
          <path d={svgPaths.p6f5cb80} fill="url(#paint0_linear_1_3090)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3090" x1="-1.48124" x2="3021.83" y1="1177.4" y2="195.203">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group336() {
  return (
    <div className="absolute inset-[-66.05%_-343.18%_-204.42%_-334.05%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.1 1526.35">
        <g id="Group">
          <path d={svgPaths.p3e70b400} fill="url(#paint0_linear_1_3009)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3009" x1="-1.4811" x2="3017.31" y1="1168.66" y2="180.683">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group337() {
  return (
    <div className="absolute inset-[-64.68%_-340.95%_-203.05%_-336.28%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.1 1515.05">
        <g id="Group">
          <path d={svgPaths.p2acffa00} fill="url(#paint0_linear_1_2999)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2999" x1="-1.48112" x2="3012.94" y1="1160" y2="166.098">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group338() {
  return (
    <div className="absolute inset-[-63.3%_-338.8%_-201.68%_-338.5%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.38 1503.73">
        <g id="Group">
          <path d={svgPaths.pc557c00} fill="url(#paint0_linear_1_2993)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2993" x1="-1.48125" x2="3008.69" y1="1151.34" y2="151.275">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group339() {
  return (
    <div className="absolute inset-[-61.94%_-336.71%_-200.31%_-340.73%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3171.97 1492.5">
        <g id="Group">
          <path d={svgPaths.p3c1ec100} fill="url(#paint0_linear_1_3240)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3240" x1="-1.48153" x2="3004.63" y1="1142.74" y2="136.32">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group340() {
  return (
    <div className="absolute inset-[-60.58%_-334.71%_-198.94%_-342.95%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3172.86 1481.25">
        <g id="Group">
          <path d={svgPaths.p2346f080} fill="url(#paint0_linear_1_3084)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3084" x1="-1.48195" x2="3000.69" y1="1134.13" y2="121.114">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group341() {
  return (
    <div className="absolute inset-[-59.24%_-332.78%_-197.57%_-345.18%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3174.09 1470.07">
        <g id="Group">
          <path d={svgPaths.p2fa9fc00} fill="url(#paint0_linear_1_3029)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3029" x1="-1.48252" x2="2996.93" y1="1125.57" y2="105.732">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group342() {
  return (
    <div className="absolute inset-[-57.9%_-330.95%_-196.2%_-347.41%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3175.69 1458.92">
        <g id="Group">
          <path d={svgPaths.p265b2800} fill="url(#paint0_linear_1_2987)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2987" x1="-1.48327" x2="2993.35" y1="1117.03" y2="90.1029">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group343() {
  return (
    <div className="absolute inset-[-56.57%_-329.16%_-194.83%_-349.63%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3177.47 1447.8">
        <g id="Group">
          <path d={svgPaths.p37c50a80} fill="url(#paint0_linear_1_3283)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3283" x1="-1.4841" x2="2989.82" y1="1108.52" y2="74.3456">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group344() {
  return (
    <div className="absolute inset-[-55.27%_-327.37%_-193.46%_-351.86%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3179.23 1436.79">
        <g id="Group">
          <path d={svgPaths.p35c2a00} fill="url(#paint0_linear_1_3175)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3175" x1="-1.48492" x2="2986.21" y1="1100.08" y2="58.6658">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group345() {
  return (
    <div className="absolute inset-[-53.96%_-325.58%_-192.09%_-354.08%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3181.02 1425.76">
        <g id="Group">
          <path d={svgPaths.p37b04600} fill="url(#paint0_linear_1_2984)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2984" x1="-1.48576" x2="2982.5" y1="1091.64" y2="42.8775">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group346() {
  return (
    <div className="absolute inset-[-52.68%_-323.79%_-190.72%_-356.31%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3182.78 1414.81">
        <g id="Group">
          <path d={svgPaths.p30fea280} fill="url(#paint0_linear_1_3301)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3301" x1="-1.48656" x2="2978.7" y1="1083.26" y2="27.1447">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group347() {
  return (
    <div className="absolute inset-[-51.4%_-322%_-189.35%_-358.53%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3184.56 1403.9">
        <g id="Group">
          <path d={svgPaths.p1f2e0388} fill="url(#paint0_linear_1_2981)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2981" x1="-1.48741" x2="2974.8" y1="1074.91" y2="11.3877">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group348() {
  return (
    <div className="absolute inset-[-50.15%_-320.2%_-187.99%_-360.76%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3186.32 1393.12">
        <g id="Group">
          <path d={svgPaths.p2fc32100} fill="url(#paint0_linear_1_2978)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2978" x1="-1.48802" x2="2970.84" y1="1066.65" y2="-4.26403">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group349() {
  return (
    <div className="absolute inset-[-48.91%_-318.42%_-186.62%_-362.98%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3188.12 1382.36">
        <g id="Group">
          <path d={svgPaths.p34f0480} fill="url(#paint0_linear_1_2975)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2975" x1="-1.48892" x2="2966.8" y1="1058.41" y2="-19.9875">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group350() {
  return (
    <div className="absolute inset-[-47.69%_-316.62%_-185.25%_-365.21%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3189.88 1371.68">
        <g id="Group">
          <path d={svgPaths.p359a3e00} fill="url(#paint0_linear_1_2972)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2972" x1="-1.4899" x2="2962.64" y1="1050.23" y2="-35.6332">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group351() {
  return (
    <div className="absolute inset-[-46.51%_-314.83%_-183.88%_-367.44%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3191.65 1361.21">
        <g id="Group">
          <path d={svgPaths.p38c76980} fill="url(#paint0_linear_1_2969)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2969" x1="-1.49072" x2="2958.48" y1="1042.22" y2="-51.0723">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group352() {
  return (
    <div className="absolute inset-[-45.4%_-313.05%_-182.51%_-369.66%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3193.45 1350.96">
        <g id="Group">
          <path d={svgPaths.p9ce5500} fill="url(#paint0_linear_1_3038)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3038" x1="-1.49156" x2="2954.34" y1="1034.37" y2="-66.2949">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group353() {
  return (
    <div className="absolute inset-[-44.29%_-311.25%_-181.14%_-371.89%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3195.2 1340.76">
        <g id="Group">
          <path d={svgPaths.p16e4b880} fill="url(#paint0_linear_1_3145)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3145" x1="-1.4923" x2="2950.07" y1="1026.56" y2="-81.4844">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group354() {
  return (
    <div className="absolute inset-[-43.22%_-309.46%_-179.77%_-374.11%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3196.96 1330.71">
        <g id="Group">
          <path d={svgPaths.p11aeec00} fill="url(#paint0_linear_1_2962)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2962" x1="-1.4932" x2="2945.77" y1="1018.87" y2="-96.5295">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group355() {
  return (
    <div className="absolute inset-[-42.17%_-307.67%_-178.4%_-376.34%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3198.74 1320.73">
        <g id="Group">
          <path d={svgPaths.pd9cf160} fill="url(#paint0_linear_1_3114)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3114" x1="-1.49403" x2="2941.4" y1="1011.22" y2="-111.564">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group356() {
  return (
    <div className="absolute inset-[-41.13%_-305.88%_-177.03%_-378.56%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3200.51 1310.81">
        <g id="Group">
          <path d={svgPaths.p22b59800} fill="url(#paint0_linear_1_2959)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2959" x1="-1.49486" x2="2936.93" y1="1003.63" y2="-126.562">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group357() {
  return (
    <div className="absolute inset-[-40.13%_-304.08%_-175.66%_-380.79%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3202.29 1301.07">
        <g id="Group">
          <path d={svgPaths.p8f48d00} fill="url(#paint0_linear_1_2956)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2956" x1="-1.49569" x2="2932.45" y1="996.169" y2="-141.386">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group358() {
  return (
    <div className="absolute inset-[-39.15%_-302.29%_-174.29%_-383.02%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3204.04 1291.38">
        <g id="Group">
          <path d={svgPaths.p28ec9080} fill="url(#paint0_linear_1_3190)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3190" x1="-1.49634" x2="2927.87" y1="988.756" y2="-156.163">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group359() {
  return (
    <div className="absolute inset-[-38.22%_-300.5%_-172.92%_-385.24%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3205.83 1281.89">
        <g id="Group">
          <path d={svgPaths.p3ad53a00} fill="url(#paint0_linear_1_2953)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2953" x1="-1.49715" x2="2923.3" y1="981.484" y2="-170.761">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group360() {
  return (
    <div className="absolute inset-[-37.3%_-298.71%_-171.55%_-387.47%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3207.61 1272.48">
        <g id="Group">
          <path d={svgPaths.p1c047900} fill="url(#paint0_linear_1_2950)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2950" x1="-1.49818" x2="2918.66" y1="974.282" y2="-185.285">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group361() {
  return (
    <div className="absolute inset-[-36.43%_-296.92%_-170.18%_-389.69%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3209.38 1263.24">
        <g id="Group">
          <path d={svgPaths.p1cc7aa80} fill="url(#paint0_linear_1_2947)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2947" x1="-1.49901" x2="2914" y1="967.204" y2="-199.627">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group362() {
  return (
    <div className="absolute inset-[-35.58%_-295.13%_-168.81%_-391.92%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3211.17 1254.1">
        <g id="Group">
          <path d={svgPaths.p8a4bc00} fill="url(#paint0_linear_1_2944)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2944" x1="-1.49974" x2="2909.29" y1="960.207" y2="-213.879">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group363() {
  return (
    <div className="absolute inset-[-34.78%_-293.34%_-167.44%_-394.14%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3212.94 1245.12">
        <g id="Group">
          <path d={svgPaths.p3dfc2f00} fill="url(#paint0_linear_1_3044)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3044" x1="-1.50063" x2="2904.55" y1="953.337" y2="-227.94">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group364() {
  return (
    <div className="absolute inset-[-34.01%_-291.55%_-166.07%_-396.37%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3214.71 1236.34">
        <g id="Group">
          <path d={svgPaths.p3ab7fef0} fill="url(#paint0_linear_1_2941)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2941" x1="-1.50149" x2="2899.83" y1="946.612" y2="-241.779">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group365() {
  return (
    <div className="absolute inset-[-33.3%_-289.77%_-164.7%_-398.59%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3216.52 1227.75">
        <g id="Group">
          <path d={svgPaths.p1106c700} fill="url(#paint0_linear_1_2938)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2938" x1="-1.50233" x2="2895.14" y1="940.036" y2="-255.405">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group366() {
  return (
    <div className="absolute inset-[-33.2%_-287.96%_-163.33%_-400.82%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3218.24 1221.71">
        <g id="Group">
          <path d={svgPaths.p3650ddf0} fill="url(#paint0_linear_1_2935)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2935" x1="-1.50314" x2="2892.05" y1="935.406" y2="-265.314">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group367() {
  return (
    <div className="absolute inset-[-32.59%_-286.18%_-161.96%_-403.04%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3220.05 1213.56">
        <g id="Group">
          <path d={svgPaths.p461aa00} fill="url(#paint0_linear_1_2932)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2932" x1="-1.50399" x2="2887.48" y1="929.168" y2="-278.382">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group368() {
  return (
    <div className="absolute inset-[-32.02%_-284.39%_-160.59%_-405.27%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3221.8 1205.58">
        <g id="Group">
          <path d={svgPaths.p413e080} fill="url(#paint0_linear_1_2929)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2929" x1="-1.50481" x2="2882.89" y1="923.063" y2="-291.201">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group369() {
  return (
    <div className="absolute inset-[-31.48%_-282.59%_-159.22%_-407.5%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3223.57 1197.7">
        <g id="Group">
          <path d={svgPaths.p1b5ca600} fill="url(#paint0_linear_1_3252)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3252" x1="-1.50548" x2="2878.26" y1="917.025" y2="-303.946">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group370() {
  return (
    <div className="absolute inset-[-30.97%_-280.8%_-157.85%_-409.72%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3225.34 1189.96">
        <g id="Group">
          <path d={svgPaths.p13727c0} fill="url(#paint0_linear_1_2926)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2926" x1="-1.50646" x2="2873.63" y1="911.102" y2="-316.506">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group371() {
  return (
    <div className="absolute inset-[-30.17%_-279.01%_-156.48%_-411.95%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3227.12 1181.02">
        <g id="Group">
          <path d={svgPaths.p2ef0100} fill="url(#paint0_linear_1_2923)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2923" x1="-1.50717" x2="2868" y1="904.256" y2="-330.901">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group372() {
  return (
    <div className="absolute inset-[-29.86%_-277.23%_-155.11%_-414.17%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3228.91 1174.1">
        <g id="Group">
          <path d={svgPaths.p22e241c0} fill="url(#paint0_linear_1_2920)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2920" x1="-1.50812" x2="2863.79" y1="898.954" y2="-342.355">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group373() {
  return (
    <div className="absolute inset-[-29.64%_-275.43%_-153.74%_-416.4%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3230.67 1167.55">
        <g id="Group">
          <path d={svgPaths.p2715c480} fill="url(#paint0_linear_1_2917)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2917" x1="-1.50895" x2="2859.77" y1="893.944" y2="-353.249">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group374() {
  return (
    <div className="absolute inset-[-29.47%_-273.65%_-152.37%_-418.62%] mix-blend-luminosity opacity-50" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3232.47 1161.18">
        <g id="Group">
          <path d={svgPaths.p10e14600} fill="url(#paint0_linear_1_2914)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2914" x1="-1.50979" x2="2855.83" y1="889.064" y2="-363.946">
            <stop stopColor="#B635FF" />
            <stop offset="0.1727" stopColor="#6F2DBD" />
            <stop offset="0.5381" stopColor="#A663CC" />
            <stop offset="1" stopColor="#171123" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group251() {
  return (
    <div className="absolute contents inset-[-254.41%_-407.84%_-235.92%_-418.62%] mix-blend-luminosity" data-name="Group">
      <Group252 />
      <Group253 />
      <Group254 />
      <Group255 />
      <Group256 />
      <Group257 />
      <Group258 />
      <Group259 />
      <Group260 />
      <Group261 />
      <Group262 />
      <Group263 />
      <Group264 />
      <Group265 />
      <Group266 />
      <Group267 />
      <Group268 />
      <Group269 />
      <Group270 />
      <Group271 />
      <Group272 />
      <Group273 />
      <Group274 />
      <Group275 />
      <Group276 />
      <Group277 />
      <Group278 />
      <Group279 />
      <Group280 />
      <Group281 />
      <Group282 />
      <Group283 />
      <Group284 />
      <Group285 />
      <Group286 />
      <Group287 />
      <Group288 />
      <Group289 />
      <Group290 />
      <Group291 />
      <Group292 />
      <Group293 />
      <Group294 />
      <Group295 />
      <Group296 />
      <Group297 />
      <Group298 />
      <Group299 />
      <Group300 />
      <Group301 />
      <Group302 />
      <Group303 />
      <Group304 />
      <Group305 />
      <Group306 />
      <Group307 />
      <Group308 />
      <Group309 />
      <Group310 />
      <Group311 />
      <Group312 />
      <Group313 />
      <Group314 />
      <Group315 />
      <Group316 />
      <Group317 />
      <Group318 />
      <Group319 />
      <Group320 />
      <Group321 />
      <Group322 />
      <Group323 />
      <Group324 />
      <Group325 />
      <Group326 />
      <Group327 />
      <Group328 />
      <Group329 />
      <Group330 />
      <Group331 />
      <Group332 />
      <Group333 />
      <Group334 />
      <Group335 />
      <Group336 />
      <Group337 />
      <Group338 />
      <Group339 />
      <Group340 />
      <Group341 />
      <Group342 />
      <Group343 />
      <Group344 />
      <Group345 />
      <Group346 />
      <Group347 />
      <Group348 />
      <Group349 />
      <Group350 />
      <Group351 />
      <Group352 />
      <Group353 />
      <Group354 />
      <Group355 />
      <Group356 />
      <Group357 />
      <Group358 />
      <Group359 />
      <Group360 />
      <Group361 />
      <Group362 />
      <Group363 />
      <Group364 />
      <Group365 />
      <Group366 />
      <Group367 />
      <Group368 />
      <Group369 />
      <Group370 />
      <Group371 />
      <Group372 />
      <Group373 />
      <Group374 />
    </div>
  );
}

function Group375() {
  return (
    <div className="h-[46px] relative w-[45.99px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.9898 45.9998">
        <g id="Group">
          <path d={svgPaths.p36d58180} fill="var(--fill-0, #FBFBFB)" id="Vector" />
          <path d={svgPaths.pa0f9e00} fill="var(--fill-0, #FBFBFB)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame78() {
  return (
    <div className="absolute bottom-0 content-stretch flex items-center left-0 overflow-clip px-[24px] w-[408px]">
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="NUM cards">
        <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[64px] tracking-[3.2px]">3</p>
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <Group375 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col font-['Montserrat:Black',sans-serif] items-start justify-center leading-[1.5] not-italic relative shrink-0 text-[24px] tracking-[1.2px]">
      <p className="relative shrink-0 text-[#fbfbfb]">DESARROLLO</p>
      <p className="relative shrink-0 text-[#63cc63]">TECNICO</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame60 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px] w-full whitespace-pre-wrap">
      <p className="font-['Montserrat:Bold',sans-serif] relative shrink-0 w-full">Convertimos el diseño en un producto funcional y escalable.</p>
      <p className="font-['Montserrat:Medium',sans-serif] relative shrink-0 w-full">Desarrollamos soluciones sólidas, eficientes y listas para producción, cuidando cada detalle técnico del proceso.</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
      <div className="content-stretch flex flex-col gap-[40px] items-start p-[32px] relative size-full">
        <Frame47 />
        <Frame26 />
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] h-full items-center min-h-px min-w-px relative">
      <div className="bg-[rgba(16,12,23,0.7)] content-stretch flex flex-col gap-[8px] h-[772px] items-start overflow-clip relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0 w-[408px] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(99,204,99,0.15)] hover:-translate-y-1 hover:border hover:border-[rgba(99,204,99,0.2)]" data-name="Card 1">
        <div className="h-[412px] overflow-clip relative shrink-0 w-[408px]" data-name="Imagenes de careds">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#100c17] h-[412px] left-1/2 mix-blend-color rounded-[8px] top-1/2 w-[408px]" />
          <img alt="" className="absolute inset-0 w-full h-full object-cover" src={imgCard1} />
          <Frame76 />
        </div>
        <Frame21 />
      </div>
      <div className="bg-[rgba(16,12,23,0.7)] content-stretch flex flex-col gap-[8px] h-[772px] items-start overflow-clip relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0 w-[408px] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(99,204,99,0.15)] hover:-translate-y-1 hover:border hover:border-[rgba(99,204,99,0.2)]" data-name="Card 2">
        <div className="h-[412px] overflow-clip relative shrink-0 w-[408px]" data-name="Imagenes de careds">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#100c17] h-[412px] left-1/2 mix-blend-color rounded-[8px] top-1/2 w-[408px]" />
          <img alt="" className="absolute inset-0 w-full h-full object-cover" src={imgCard2} />
          <Frame77 />
        </div>
        <Frame23 />
      </div>
      <div className="bg-[rgba(16,12,23,0.7)] content-stretch flex flex-col gap-[8px] h-[772px] items-start overflow-clip relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0 w-[408px] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(99,204,99,0.15)] hover:-translate-y-1 hover:border hover:border-[rgba(99,204,99,0.2)]" data-name="Card 3">
        <div className="h-[412px] overflow-clip relative shrink-0 w-[408px]" data-name="Imagenes de careds">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#100c17] h-[412px] left-1/2 mix-blend-color rounded-[8px] top-1/2 w-[408px]" />
          <img alt="" className="absolute inset-0 w-full h-full object-cover" src={imgCard3} />
          <Frame78 />
        </div>
        <Frame25 />
      </div>
    </div>
  );
}

export function Frame1() {
  return (
    <div className="bg-[#100c17] h-[900px] relative shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="relative size-full">
          <Background1 />
          <div className="content-stretch flex gap-[32px] items-center px-[56px] py-[64px] relative size-full max-w-[1440px] mx-auto">
            <Frame43 />
            <Frame8 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="absolute inset-0 size-full mix-blend-lighten overflow-clip z-0" data-name="Background">
       <img alt="" className="w-full h-full object-cover object-center" src={imgImageBg31} />
    </div>
  );
}

function Group376() {
  return (
    <div className="absolute inset-[3.03%_24.28%_4.62%_24.28%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.3443 30.475">
        <g id="Group">
          <path d={svgPaths.p107d4080} fill="var(--fill-0, #6F2DBD)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p2db7a600} fill="var(--fill-0, #6F2DBD)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function GgScrollV1() {
  return (
    <div className="h-[33px] overflow-clip relative shrink-0 w-[24px]" data-name="gg:scroll-v">
      <Group376 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0">
      <div className="flex h-[236px] items-center justify-center relative shrink-0 w-[24px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "63" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="content-stretch flex gap-[16px] items-center relative" data-name="Pagination">
            <div className="flex items-center justify-center relative shrink-0 size-[8px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
              <div className="flex-none rotate-90">
                <div className="relative size-[8px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" fill="var(--fill-0, #6F2DBD)" id="Ellipse 2" r="4" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#6f2dbd] text-[16px] tracking-[0.8px]">SERVICIOS</p>
            <div className="h-0 relative shrink-0 w-[100px]">
              <div className="absolute inset-[-1.5px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 1.5">
                  <line id="Line 2" stroke="var(--stroke-0, #6F2DBD)" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="99.25" y1="0.75" y2="0.75" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GgScrollV1 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="bg-[#6f2dbd] content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0">
      <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[32px] tracking-[1.6px]"># BRANDING</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#63cc63] text-[20px] text-right tracking-[1px] w-full whitespace-pre-wrap">Identidad y diseño de marca</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-end justify-center relative shrink-0 w-full">
      <Frame54 />
      <Frame28 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#171123] text-[20px] text-right tracking-[1px] w-full whitespace-pre-wrap">Creamos marcas coherentes, reconocibles y preparadas para crecer en entornos digitales.</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
      <Frame56 />
      <Frame55 />
    </div>
  );
}

function Group379() {
  return (
    <div className="opacity-20 relative size-full" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 111 111">
        <g id="Group">
          <path d={svgPaths.p3925ddc0} fill="var(--fill-0, #A663CC)" id="Vector" />
          <path d={svgPaths.p2e016b00} fill="var(--fill-0, #A663CC)" id="Vector_2" />
          <path d={svgPaths.p3b73d00} fill="var(--fill-0, #A663CC)" id="Vector_3" />
          <path d={svgPaths.p15677200} fill="var(--fill-0, #A663CC)" id="Vector_4" />
          <path d={svgPaths.p1fbee000} fill="var(--fill-0, #A663CC)" id="Vector_5" />
          <path d={svgPaths.p222ebdf0} fill="var(--fill-0, #A663CC)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Group378() {
  return (
    <div className="absolute top-0 left-0 size-[111px]" data-name="Group">
      <div className="flex-none rotate-180 size-[111px]">
        <Group379 />
      </div>
    </div>
  );
}

function Group377() {
  return (
    <div className="absolute top-0 left-0 size-[111px]" data-name="Group">
      <Group378 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-[#fbfbfb] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(111,45,189,0.2)] hover:-translate-y-1" data-name="Card">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full relative">
        <Group377 />
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center p-[32px] relative size-full">
          <Frame27 />
        </div>
      </div>
    </div>
  );
}

function Frame61() {
  return (
    <div className="bg-[#6f2dbd] content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0">
      <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[32px] tracking-[1.6px]"># UX</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#63cc63] text-[20px] text-right tracking-[1px]">Experiencia de usuario como eje</p>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full">
      <Frame61 />
      <Frame30 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#171123] text-[20px] tracking-[1px] w-full whitespace-pre-wrap">Diseñamos productos centrados en las personas, optimizando usabilidad, claridad y experiencia.</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-full">
      <Frame57 />
      <Frame62 />
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-[#fbfbfb] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(111,45,189,0.2)] hover:-translate-y-1" data-name="Card">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[32px] relative size-full">
          <Frame29 />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative w-full">
      <Card3 />
      <Card4 />
    </div>
  );
}

function Frame64() {
  return (
    <div className="bg-[#6f2dbd] content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0">
      <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[32px] tracking-[1.6px]"># DEVELOPMENT</p>
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#63cc63] text-[20px] text-right tracking-[1px] w-full whitespace-pre-wrap">Desarrollo de productos digitales</p>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-end justify-center relative shrink-0 w-full">
      <Frame64 />
      <Frame65 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#171123] text-[20px] text-right tracking-[1px] w-full whitespace-pre-wrap">Construimos soluciones técnicas confiables, escalables y alineadas a los objetivos del negocio.</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
      <Frame63 />
      <Frame33 />
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-[#fbfbfb] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(111,45,189,0.2)] hover:-translate-y-1" data-name="Card">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[32px] relative size-full">
          <Frame32 />
        </div>
      </div>
    </div>
  );
}

function Frame74() {
  return (
    <div className="bg-[#6f2dbd] content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shrink-0">
      <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[32px] tracking-[1.6px]"># AUTOMATIZATION</p>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#63cc63] text-[20px] tracking-[1px] w-full whitespace-pre-wrap">Automatización inteligente con IA</p>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full">
      <Frame74 />
      <Frame75 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#171123] text-[20px] tracking-[1px] w-full whitespace-pre-wrap">Optimizamos procesos mediante automatización y uso estratégico de IA.</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
      <Frame73 />
      <Frame35 />
    </div>
  );
}

function Group382() {
  return (
    <div className="opacity-20 relative size-full" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 111 111">
        <g id="Group">
          <path d={svgPaths.p3925ddc0} fill="var(--fill-0, #A663CC)" id="Vector" />
          <path d={svgPaths.p2e016b00} fill="var(--fill-0, #A663CC)" id="Vector_2" />
          <path d={svgPaths.pc060b80} fill="var(--fill-0, #A663CC)" id="Vector_3" />
          <path d={svgPaths.p1a247780} fill="var(--fill-0, #A663CC)" id="Vector_4" />
          <path d={svgPaths.p1fbee000} fill="var(--fill-0, #A663CC)" id="Vector_5" />
          <path d={svgPaths.p222ebdf0} fill="var(--fill-0, #A663CC)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Group381() {
  return (
    <div className="absolute top-0 right-0 size-[111px]" data-name="Group">
      <div className="-scale-y-100 flex-none size-[111px]">
        <Group382 />
      </div>
    </div>
  );
}

function Group380() {
  return (
    <div className="absolute top-0 right-0 size-[111px]" data-name="Group">
      <Group381 />
    </div>
  );
}

function Card6() {
  return (
    <div className="bg-[#fbfbfb] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0px_15px_30px_10px_rgba(111,45,189,0.2)] hover:-translate-y-1" data-name="Card">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full relative">
        <Group380 />
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center p-[32px] relative size-full">
          <Frame34 />
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative w-full">
      <Card5 />
      <Card6 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-full items-start justify-center relative shrink-0 w-[1280px]">
      <Frame10 />
      <Frame11 />
    </div>
  );
}

export function Frame5() {
  return (
    <div className="h-[900px] relative shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="relative size-full">
          <Background2 />
          <div className="content-stretch flex gap-[32px] items-center px-[56px] py-[64px] relative size-full max-w-[1440px] mx-auto">
            <Frame48 />
            <Frame7 />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Background3() {
  return (
    <div className="absolute inset-0 size-full mix-blend-lighten overflow-clip z-0" data-name="Background">
       <img alt="" className="w-full h-full object-cover object-center" src={imgImageBg41} />
    </div>
  );
}

function Group383() {
  return (
    <div className="absolute inset-[3.03%_24.28%_4.62%_24.28%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.3443 30.475">
        <g id="Group">
          <path d={svgPaths.p107d4080} fill="var(--fill-0, #63CC63)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p2db7a600} fill="var(--fill-0, #63CC63)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function GgScrollV2() {
  return (
    <div className="h-[33px] overflow-clip relative shrink-0 w-[24px]" data-name="gg:scroll-v">
      <Group383 />
    </div>
  );
}

export function Frame49() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0">
      <div className="flex h-[239px] items-center justify-center relative shrink-0 w-[24px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "63" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="content-stretch flex gap-[16px] items-center relative" data-name="Pagination">
            <div className="flex items-center justify-center relative shrink-0 size-[8px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
              <div className="flex-none rotate-90">
                <div className="relative size-[8px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" fill="var(--fill-0, #63CC63)" id="Ellipse 2" r="4" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#63cc63] text-[16px] tracking-[0.8px]">CONTACTO</p>
            <div className="h-0 relative shrink-0 w-[100px]">
              <div className="absolute inset-[-1.5px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 1.5">
                  <line id="Line 2" stroke="var(--stroke-0, #63CC63)" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="99.25" y1="0.75" y2="0.75" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GgScrollV2 />
    </div>
  );
}

function Error() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="error">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="error">
          <mask height="24" id="mask0_1_3214" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_3214)">
            <path d={svgPaths.p35d5b80} fill="var(--fill-0, #A663CC)" id="error_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Error />
      <p className="font-['Montserrat:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#a663cc] text-[20px] tracking-[1px]">Respondemos a la brevedad.</p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[20px] tracking-[1px] w-full whitespace-pre-wrap">Mandanos un mensaje para coordinar una reunión y contarnos sobre tu idea o proyecto.</p>
      <Frame80 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Black',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[32px] tracking-[1.6px]">HABLÁ CON NOSOTROS</p>
      <Frame37 />
    </div>
  );
}

function Card7() {
  return (
    <div className="bg-[rgba(16,12,23,0.7)] content-stretch flex flex-col items-center justify-center overflow-clip p-[32px] relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0 w-[622px]" data-name="Card">
      <Frame36 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Card7 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-end justify-center relative shrink-0 w-full">
      <Frame12 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[20px] tracking-[1px] w-full whitespace-pre-wrap">También disponemos de otros medios de contacto, ya sea por que quiere mandar un email usted mismo o quiere algo mas directo.</p>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame52 />
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="arrow_right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow_right">
          <mask height="24" id="mask0_1_3230" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_3230)">
            <path d="M10 17V7L15 12L10 17Z" fill="var(--fill-0, #FBFBFB)" id="arrow_right_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="arrow_right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow_right">
          <mask height="24" id="mask0_1_3230" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_3230)">
            <path d="M10 17V7L15 12L10 17Z" fill="var(--fill-0, #FBFBFB)" id="arrow_right_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame81() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full">
      <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[70px]" data-name="Boton CTA Nav">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[70px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[16px] relative w-full">
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">WHATSAPP</p>
            <ArrowRight />
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[70px]" data-name="Boton CTA Nav">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[70px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[16px] relative w-full">
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">ENVIAR EMAIL</p>
            <ArrowRight1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="bg-[rgba(16,12,23,0.7)] content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip p-[32px] relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] shrink-0 w-[622px]" data-name="Card">
      <Frame51 />
      <Frame81 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Card8 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-end justify-center relative shrink-0 w-full">
      <Frame13 />
    </div>
  );
}

export function Frame79() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] h-full items-start min-h-px min-w-px relative">
      <Frame38 />
      <Frame50 />
    </div>
  );
}

function Frame85() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Italic',sans-serif] font-normal italic leading-[1.5] relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">Nombre *</p>
    </div>
  );
}

function Frame84() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame85 />
    </div>
  );
}

function Frame87() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Italic',sans-serif] font-normal italic leading-[1.5] relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">Empresa</p>
    </div>
  );
}

function Frame86() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame87 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[#171123] relative rounded-[16px] shrink-0 w-full" data-name="Inputs">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start px-[24px] py-[16px] relative w-full">
            <Frame84 />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#171123] border-solid inset-0 pointer-events-none rounded-[16px]" />
      </div>
      <div className="bg-[#171123] relative rounded-[16px] shrink-0 w-full" data-name="Inputs">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start px-[24px] py-[16px] relative w-full">
            <Frame86 />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#171123] border-solid inset-0 pointer-events-none rounded-[16px]" />
      </div>
    </div>
  );
}

function Frame90() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Italic',sans-serif] font-normal italic leading-[1.5] relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">Email *</p>
    </div>
  );
}

function Frame89() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame90 />
    </div>
  );
}

function Frame92() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Italic',sans-serif] font-normal italic leading-[1.5] relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">Teléfono</p>
    </div>
  );
}

function Frame91() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame92 />
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[#171123] relative rounded-[16px] shrink-0 w-full" data-name="Inputs">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start px-[24px] py-[16px] relative w-full">
            <Frame89 />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#171123] border-solid inset-0 pointer-events-none rounded-[16px]" />
      </div>
      <div className="bg-[#171123] relative rounded-[16px] shrink-0 w-full" data-name="Inputs">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start px-[24px] py-[16px] relative w-full">
            <Frame91 />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#171123] border-solid inset-0 pointer-events-none rounded-[16px]" />
      </div>
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame83 />
      <Frame88 />
    </div>
  );
}

function Frame94() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="font-['Montserrat:Italic',sans-serif] font-normal italic leading-[1.5] relative shrink-0 text-[#fbfbfb] text-[16px] tracking-[0.8px]">Mensaje *</p>
    </div>
  );
}

function Frame93() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame94 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
      <Frame82 />
      <div className="bg-[#171123] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Inputs">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-start px-[24px] py-[16px] relative size-full">
            <Frame93 />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#171123] border-solid inset-0 pointer-events-none rounded-[16px]" />
      </div>
    </div>
  );
}

export function ArrowRight2() {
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

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[32px] h-full items-start min-h-px min-w-px relative">
      <Frame79 />
      <div className="bg-[rgba(16,12,23,0.7)] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)]" data-name="Form">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[32px] items-start p-[16px] relative size-full">
            <Frame53 />
            <div className="bg-[#3d3d3d] opacity-50 relative rounded-[70px] shrink-0 w-full" data-name="Boton CTA">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[16px] relative w-full">
                  <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#6d6d6d] text-[16px] tracking-[0.8px]">ENVIAR</p>
                  <ArrowRight2 />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Frame2() {
  return (
    <div className="bg-[#100c17] h-[900px] relative shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[32px] items-start px-[56px] py-[64px] relative size-full">
          <Background3 />
          <Frame49 />
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Maven() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[351px] left-[calc(50%-0.5px)] top-[calc(50%+37px)] w-[1345px]" data-name="MAVEN 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1345 351">
        <g filter="url(#filter0_i_1_3002)" id="MAVEN 1" opacity="0.4">
          <path d={svgPaths.p9938000} fill="var(--fill-0, #100C17)" id="Vector" />
          <path d={svgPaths.p396a2080} fill="var(--fill-0, #100C17)" id="Vector_2" />
          <path d={svgPaths.p63c5d00} fill="var(--fill-0, #100C17)" id="Vector_3" />
          <path d={svgPaths.p3c460400} fill="var(--fill-0, #100C17)" id="Vector_4" />
          <path d={svgPaths.p1ee44300} fill="var(--fill-0, #100C17)" id="Vector_5" />
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="351" id="filter0_i_1_3002" width="1345" x="0" y="0">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dx="-99" />
            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0" />
            <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3002" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

function Frame95() {
  return (
    <div className="absolute h-[425px] left-1/2 -translate-x-1/2 top-0 w-[1440px]">
      <Maven />
    </div>
  );
}

function Group384() {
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

function Frame4() {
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

function Frame98() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <Frame4 />
    </div>
  );
}

function Frame97() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-[56px] top-[24.5px]">
      <Group384 />
      <Frame98 />
    </div>
  );
}

function Frame96() {
  return (
    <div className="h-[90px] relative shrink-0 w-[397px]">
      <div className="absolute h-[90px] left-0 top-0 w-[397px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 397 90">
          <path d={svgPaths.pe91c00} fill="var(--fill-0, #040404)" id="Rectangle 15" />
        </svg>
      </div>
      <Frame97 />
    </div>
  );
}

function EvaEmailOutline() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="eva:email-outline">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="eva:email-outline">
          <path d={svgPaths.p26572100} fill="var(--fill-0, #A663CC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group386() {
  return (
    <div className="absolute inset-[0_0.48%_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[32px_32px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.8467 32">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.pacd5c00} fill="var(--fill-0, #A663CC)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group386 />
    </div>
  );
}

function Group385() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <ClipPathGroup />
    </div>
  );
}

function AkarIconsWhatsappFill() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32px]" data-name="akar-icons:whatsapp-fill">
      <Group385 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0">
      <EvaEmailOutline />
      <AkarIconsWhatsappFill />
    </div>
  );
}

function Head() {
  return (
    <div className="absolute bg-[#040404] bottom-0 content-stretch flex h-[90px] items-center justify-between left-0 overflow-clip pr-[56px] w-full" data-name="Head">
      <Frame96 />
      <Frame99 />
    </div>
  );
}

export function Frame3() {
  return (
    <div className="bg-black h-[425px] relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-end px-[56px] relative size-full">
          <Frame95 />
          <Head />
        </div>
      </div>
    </div>
  );
}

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

function Frame101() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-[56px] top-[24.5px]">
      <Group387 />
      <Frame102 />
    </div>
  );
}

function Frame100() {
  return (
    <div className="h-[90px] relative shrink-0 w-[397px]">
      <div className="absolute h-[90px] left-0 top-0 w-[397px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 397 90">
          <path d={svgPaths.pe91c00} fill="var(--fill-0, black)" fillOpacity="0.35" id="Rectangle 15" />
        </svg>
      </div>
      <Frame101 />
    </div>
  );
}

function Frame103() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] h-[80px] items-center min-h-px min-w-px relative">
      <div className="content-stretch flex h-full items-center overflow-clip px-[32px] py-[8px] relative shrink-0" data-name="Botones">
        <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#efefef] text-[16px] tracking-[0.8px]">PROCESO</p>
      </div>
      <div className="content-stretch flex h-full items-center overflow-clip px-[32px] py-[8px] relative shrink-0" data-name="Botones">
        <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#efefef] text-[16px] tracking-[0.8px]">SERVICIOS</p>
      </div>
      <div className="content-stretch flex h-full items-center overflow-clip px-[32px] py-[8px] relative shrink-0" data-name="Botones">
        <p className="font-['Montserrat:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#efefef] text-[16px] tracking-[0.8px]">TRABAJOS</p>
      </div>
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

export default function HighCompleta() {
  return (
    <div className="bg-[#100c17] content-stretch flex flex-col items-center relative size-full" data-name="High - Completa">
      <Frame />
      <Frame1 />
      <Frame5 />
      <Frame2 />
      <Frame3 />
      <div className="absolute bottom-0 h-[4025px] left-0 pointer-events-none top-0">
        <div className="bg-[#16101d] content-stretch flex gap-[64px] h-[90px] items-center overflow-clip pointer-events-auto pr-[56px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.15)] sticky top-0 w-[1440px]" data-name="Head">
          <Frame100 />
          <Frame103 />
          <div className="bg-[#fbfbfb] content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[16px] relative rounded-[70px] shrink-0" data-name="Boton CTA Nav">
            <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#100c17] text-[16px] tracking-[0.8px]">HABLEMOS!</p>
            <ArrowRight3 />
          </div>
        </div>
      </div>
    </div>
  );
}