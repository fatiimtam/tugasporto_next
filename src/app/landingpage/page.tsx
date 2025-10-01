"use client";

import { useRouter } from "next/navigation";
import { FaInstagram, FaWhatsapp, FaTiktok, FaGithub } from "react-icons/fa";

function TechSkillBar({ name, value }: { name: string; value: number }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded h-2 overflow-hidden">
        <div
          className="h-2 bg-gray-300 rounded"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function CircleBar({ value, label }) {
  const r = 40;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="absolute w-25 h-25 -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={r}
            stroke="#334155"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r={r}
            stroke="#ced4da"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - value / 100)}
          />
        </svg>
        <span className="text-white font-semibold">{value}%</span>
      </div>
      <p className="mt-2 text-sm">{label}</p>
    </div>
  );
}

export default function Home() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/portfolio");
  };

  return (
    <div className="flex flex-col text-white bg-gradient-to-t from-[#1D1F21] to-[#31343c]">
      {/* Section 1 */}
      <section className="flex min-h-screen items-center justify-center px-10 py-20">
        <div className="flex flex-col md:flex-row gap-47 items-center">
          {/* Intro */}
          <div>
            <h1 className="text-[30px] font-semibold text-gray-400">
              Hello! It's me,
            </h1>
            <h1 className="text-5xl font-bold">Fathimah Nurul Mosthafavi</h1>
            <h1 className="text-[30px] mb-13 text-gray-400">
              And I'm a student majoring in Computer Science.
            </h1>
            <p className="text-[19px] text-gray-200">
              ♡ Feel free to check out my Social Platforms !
            </p>

            {/* Socials */}
            <div className="flex gap-6 mt-4">
              <a
                href="https://instagram.com/fatiimtam"
                className="p-3 border-2 rounded-full social-icon transition-transform duration-600 ease-in-out
             hover:scale-110 hover:border-[#ffffff] hover:bg-[#ffffff] hover:text-gray-700"
              >
                <FaInstagram size={27} />
              </a>
              <a
                href="https://wa.me/6281244286005"
                className="p-3 border-2 rounded-full social-icon transition-transform duration-600 ease-in-out
             hover:scale-110 hover:border-[#ffffff] hover:bg-[#ffffff] hover:text-gray-700"
              >
                <FaWhatsapp size={27} />
              </a>
              <a
                href="https://tiktok.com/@youruser"
                className="p-3 border-2 rounded-full social-icon transition-transform duration-600 ease-in-out
             hover:scale-110 hover:border-[#ffffff] hover:bg-[#ffffff] hover:text-gray-700"
              >
                <FaTiktok size={27} />
              </a>
              <a
                href="https://github.com/fatiimtam"
                className="p-3 border-2 rounded-full social-icon transition-transform duration-600 ease-in-out
             hover:scale-110 hover:border-[#ffffff] hover:bg-[#ffffff] hover:text-gray-700"
              >
                <FaGithub size={27} />
              </a>
            </div>

            {/* Button */}
            <button
              onClick={handleClick}
              className="mt-13 bg-white text-[#1D1F21] font-bold px-5 py-3 rounded-full hover:bg-[#1D1F21] hover:text-white transition drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]"
            >
              ⟢ More About Me
            </button>
          </div>

          {/* Profile */}
          <div className="w-99 h-99 border-2 border-gray-400 rounded-full overflow-hidden drop-shadow-[0_0_14px_rgba(255,255,255,0.25)]">
            <img
              src="/images/fatim2.jpg"
              alt="Fathimah Nurul Mosthafavi"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="px-10 py-20 max-w-7xl mx-auto text-left justify-center min-h-screen">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div
            className="w-70 h-70 flex-shrink-0 flex-grow-0
                  border-2 border-gray-400 rounded-full overflow-hidden
                  drop-shadow-[0_0_14px_rgba(255,255,255,0.25)]"
          >
            <img
              src="/images/fatim3.jpg"
              alt="Fathimah Nurul Mosthafavi"
              className="object-cover w-full h-full"
            />
          </div>

          <div>
            <h2 className="text-5xl font-bold mb-8">
              About <span className="text-gray-400">Me</span> (˵˃ ᗜ ˂˵)
            </h2>
            <p className="text-gray-400 text-[20px] leading-relaxed">
              I’m a creative mind with a strong passion for art and design.
              Drawing has been my favorite way to express myself for as long as
              I can remember—and I’m proud to say I’m pretty good at it. I also
              love crafting clean, eye-catching, user-friendly interfaces and
              have solid skills in UI design.
            </p>
            <p className="text-gray-400 text-[20px] leading-relaxed mt-4">
              I’m naturally quiet when meeting new people and sometimes find
              social situations a bit challenging, but I thrive when I’m focused
              on a project. Even though I find it hard to manage my time. I’ve
              also gained real-world experience running my own small business
              through art commissions, which has sharpened both my creative and
              entrepreneurial skills.
            </p>
            <button
              onClick={handleClick}
              className="mt-11 bg-white text-[#1D1F21] font-bold px-5 py-3 rounded-full hover:bg-[#1D1F21] hover:text-white transition drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]"
            >
              ⟢ More About Me
            </button>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="min-h-screen">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-400 mb-14">
            My <span className="text-white">Services 𐔌՞. .՞𐦯</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service 1 */}
            <div
              className="bg-[#16181a] rounded-2xl p-8 shadow-xl 
                      border border-gray-300/20 
                      hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.2)]
                      transform transition-transform duration-400
                      hover:-translate-y-2"
            >
              <h3 className="text-2xl font-semibold mb-4 text-white">
                UI/UX Design ♡
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I provide professional UI/UX design services focused on
                intuitive, aesthetic, and functional user interfaces for web and
                mobile.
              </p>
              <button
                className="px-6 py-2 rounded-full bg-gray-400 text-slate-900 font-bold
                           hover:bg-gray-200 transition"
              >
                ⟢ Contact Me
              </button>
            </div>

            {/* Service 2 */}
            <div
              className="bg-[#16181a] rounded-2xl p-8 shadow-xl 
                      border border-gray-300/20 
                      hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.2)]
                      transform transition-transform duration-400
                      hover:-translate-y-2"
            >
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Graphic Design ♡
              </h3>
              <p className="text-gray-300 mb-14 leading-relaxed">
                I bring your ideas to life with creative, effective visual
                designs that build a strong brand identity.
              </p>
              <button
                className="px-6 py-2 rounded-full bg-gray-400 text-slate-900 font-bold
                           hover:bg-gray-200 transition"
              >
                ⟢ Contact Me
              </button>
            </div>

            {/* Service 3 */}
            <div
              className="bg-[#16181a] rounded-2xl p-8 shadow-xl 
                      border border-gray-300/20 
                      hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]
                      transform transition-transform duration-400
                      hover:-translate-y-2"
            >
              <h3 className="text-2xl font-semibold mb-4 text-white">
                Frontend Dev ♡
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I create responsive, modern web interfaces using HTML, CSS, and
                JavaScript that look great on all devices.
              </p>
              <button
                className="px-6 py-2 rounded-full bg-gray-400 text-slate-900 font-bold 
                           hover:bg-gray-200 transition"
              >
                ⟢ Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-400 text-center mb-14">
            My <span className="text-white">Skills ✦˖°.</span>
          </h2>

          <div className="flex flex-col md:flex-row gap-20">
            {/* Technical Skills */}
            <div className="flex-1 text-center bg-[#16181a] p-15 rounded-2xl shadow-xl border border-gray-300/20 hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.2)]
                      transform transition-transform duration-400
                      hover:-translate-y-2">
              <h3 className="inline-block text-2xl font-semibold text-white mb-8 border-b-4 border-gray-600 pb-1">
                Technical Skills
              </h3>

              <TechSkillBar name="HTML" value={90} />
              <TechSkillBar name="CSS" value={60} />
              <TechSkillBar name="JavaScript" value={45} />
              <TechSkillBar name="Python" value={50} />
              <TechSkillBar name="React" value={75} />
            </div>

            {/* Professional Skills */}
            <div className="flex-1 flex flex-col items-center text-center 
                bg-[#16181a] p-6 rounded-2xl shadow-xl border border-gray-300/20 justify-center hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.2)]
                      transform transition-transform duration-400
                      hover:-translate-y-2">
              <h3 className="text-2xl font-semibold text-white mb-10 
                 border-b-4 border-gray-600 pb-1 inline-block">
                Professional Skills
              </h3>

              <div className="grid grid-cols-2 gap-15 place-items-center">
                <CircleBar value={90} label="Creativity" />
                <CircleBar value={80} label="Communication" />
                <CircleBar value={75} label="Teamwork" />
                <CircleBar value={85} label="Problem Solving" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
