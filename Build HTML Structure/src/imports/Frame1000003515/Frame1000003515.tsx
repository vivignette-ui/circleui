import svgPaths from "./svg-kxico9t8q0";

function Group() {
  return (
    <div className="absolute left-0 size-[131.431px] top-0">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 131.431 131.431">
        <g id="Group 1000002962">
          <circle cx="65.7153" cy="65.7152" fill="var(--fill-0, #302C9A)" id="Ellipse 12" r="47.6974" transform="rotate(103.897 65.7153 65.7152)" />
          <circle cx="65.7153" cy="65.7153" fill="url(#paint0_linear_1_2755)" fillOpacity="0.8" id="Ellipse 13" r="47.6974" transform="rotate(-148.038 65.7153 65.7153)" />
          <path d={svgPaths.p16f0fbf0} fill="url(#paint1_linear_1_2755)" fillOpacity="0.08" id="Ellipse 14" />
          <path d={svgPaths.p154de300} fill="url(#paint2_linear_1_2755)" fillOpacity="0.6" id="Ellipse 15" opacity="0.76" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2755" x1="65.7153" x2="65.8175" y1="18.0179" y2="101.99">
            <stop stopColor="#00D0FF" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_2755" x1="57.2685" x2="162.58" y1="61.1496" y2="123.788">
            <stop offset="0.177885" stopColor="#6CBACC" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_2755" x1="62.6247" x2="68.7549" y1="113.244" y2="18.0469">
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <Group />
    </div>
  );
}