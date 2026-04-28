import imgDoNotChangeAnythingRemoveNanoBanana20805619 from "../../imports/Frame1000003514/aa04db03ac8a06a3486d1e8103f2278d2bd93c65.png";
import imgRectangle307 from "../../imports/Frame1000003514/99fd0a334ab13cb85c1881c10bd109e8702a879e.png";
import imgDentsuVectorLogo1 from "../../imports/Frame1000003514/3ca620f4e57e0daca6b28be28a666576b498a18f.png";
import imgHereIGaveYou4Images3BenNanoBanana2973899 from "../../imports/Frame1000003514/fda2ff35c05734f6b65f9c01418320b53da3cd11.png";

export default function PortfolioLayout() {
  return (
    <div className="relative w-full bg-black">
      {/* Genevieve Section - Dark */}
      <section className="relative h-[1363px] w-full bg-black flex items-center justify-center">
        <div className="relative w-full max-w-[1200px] px-8">
          <div className="text-white text-center">
            <h1 className="text-[120px] font-bold mb-4">Genevieve</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              I'm a Senior Product Designer at Dentsu and the Founder of{" "}
              <a href="https://www.zeyaai.com/" target="_blank" className="text-orange-400 underline">
                ZeyaAI
              </a>
              . I work at the intersection of AI and Product Design.
            </p>
          </div>

          {/* Trophy Display */}
          <div className="flex items-center justify-center gap-8 mt-20">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="relative">
                <div className="w-32 h-40 bg-gradient-to-b from-gray-700 to-black rounded-xl border-2 border-gray-600 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-b from-yellow-200 to-yellow-700 rounded-full" />
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white text-sm font-semibold">
                  {i === 0 ? "P" : i === 1 ? "K" : i === 2 ? "A" : i === 3 ? "G" : i === 4 ? "E" : i === 5 ? "Q" : "A"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Large A Section - White */}
      <section className="relative h-[1117px] w-full bg-white flex items-center justify-center overflow-hidden">
        <div className="text-[700px] font-normal text-black opacity-100 leading-none">A</div>
        <div className="absolute bottom-40 left-1/2 -translate-x-1/2 max-w-2xl text-center">
          <p className="text-gray-500 text-base leading-relaxed">
            I'm a Senior Product Designer at Dentsu and the Founder of{" "}
            <a href="https://www.zeyaai.com/" target="_blank" className="text-orange-400 underline">
              ZeyaAI
            </a>
            . I work at the intersection of AI and Product Design. I've launched digital ownership app, facing over 2M people and seeing 52% growth in MAU. I care about the nuances in a journey, generating a simple path that invites users to begin and return.
          </p>
        </div>
      </section>

      {/* Nyla Section - Light Gray */}
      <section className="relative h-[1117px] w-full bg-[#f6f6f6] flex items-center justify-center overflow-hidden">
        <div className="text-[700px] font-medium text-gray-300 opacity-30 absolute leading-none">A</div>

        {/* Colorful Diamonds */}
        <div className="relative flex items-center justify-center gap-6">
          {[
            { color: "bg-blue-300", img: imgHereIGaveYou4Images3BenNanoBanana2973899 },
            { color: "bg-cyan-300", img: imgRectangle307 },
            { color: "bg-pink-300", img: imgDoNotChangeAnythingRemoveNanoBanana20805619 },
            { color: "bg-purple-300", img: null },
            { color: "bg-yellow-300", img: null }
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className={`w-24 h-24 ${item.color} rounded-full transform rotate-45 shadow-lg`}>
                {item.img && (
                  <img src={item.img} alt="" className="w-full h-full object-cover rounded-full -rotate-45" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-32 text-gray-400 text-4xl font-light">Nyla</div>
      </section>

      {/* Subaru Section - Blue */}
      <section className="relative h-[1117px] w-full bg-[#007bff] flex items-center justify-center overflow-hidden">
        <div className="text-[700px] font-medium text-[#0066cc] opacity-20 absolute leading-none">Q</div>

        <div className="relative z-10 text-center">
          <h2 className="text-white text-6xl font-bold mb-16">Subaru</h2>

          {/* Mobile Mockups */}
          <div className="flex items-center justify-center gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="relative">
                <div className="w-64 h-[550px] bg-black rounded-[40px] border-4 border-gray-700 p-3 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-b from-gray-800 to-gray-900 rounded-[30px] overflow-hidden">
                    {/* Screen Content */}
                    <div className="p-4">
                      <div className="w-24 h-6 bg-gray-700 rounded-full mx-auto mb-4" />
                      <div className="space-y-4">
                        <div className="h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg" />
                        <div className="h-4 bg-gray-700 rounded w-3/4" />
                        <div className="h-4 bg-gray-700 rounded w-1/2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dentsu Section - White */}
      <section className="relative h-[1117px] w-full bg-white flex items-center justify-center overflow-hidden">
        <div className="text-[700px] font-medium text-gray-300 opacity-30 absolute leading-none tracking-[-64px]">10</div>

        <div className="relative z-10 text-center">
          <img src={imgDentsuVectorLogo1} alt="dentsu" className="h-24 mx-auto opacity-80" />
        </div>
      </section>
    </div>
  );
}
