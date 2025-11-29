// export default function AboutSection() {
//   return (
//     <section
//   id="about"
//   className="scroll-mt-24 bg-[#0d0f17] min-h-screen text-white pt-0 pb-24 px-6 flex flex-col items-center"
// >

//       {/* ---- TOP HEADING ---- */}
//       <div className="text-center mb-14">
//         <p className="inline-block px-6 py-2 bg-[#141824] text-blue-300 rounded-full text-sm mb-4">
//           About Me
//         </p>

//         <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
//           Meet your next Software & Communication Engineer
//         </h1>

//         <p className="text-gray-400 max-w-2xl mt-4 text-lg mx-auto text-center">
//           I design and develop scalable communication engines, real-time data
//           systems, industrial dashboards, and automation software for Industry 4.0
//           applications.
//         </p>
//       </div>

//       {/* ---- MAIN GRID ---- */}
//       <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12">
//         {/* LEFT — PROFILE CARD */}
//         <div className="bg-[#171b25] p-8 rounded-2xl border border-gray-800 shadow-xl flex flex-col items-center">
//           <div className="w-44 h-44 bg-gray-700 rounded-full mb-6" />

//           <h2 className="text-2xl font-semibold">Gokul R</h2>
//           <p className="text-blue-400 text-lg font-medium mt-1">
//             Software & Communication Engineer
//           </p>

//           <p className="text-gray-400 mt-2">📍 Bengaluru, India</p>

//           <div className="flex gap-4 mt-6">
//             <a className="bg-[#212633] p-3 rounded-lg hover:bg-[#2e3447] transition">📧</a>
//             <a className="bg-[#212633] p-3 rounded-lg hover:bg-[#2e3447] transition">in</a>
//             <a className="bg-[#212633] p-3 rounded-lg hover:bg-[#2e3447] transition">{'</>'}</a>
//           </div>
//         </div>

//         {/* RIGHT — ABOUT CONTENT */}
//         <div className="bg-[#171b25] p-10 rounded-2xl border border-gray-800 shadow-xl">
//           <h2 className="text-3xl font-semibold text-white mb-6">
//             Software & Communication Engineer
//           </h2>

//           <p className="text-gray-300 leading-relaxed mb-4">
//             I am a Software & Communication Engineer experienced in building robust
//             communication layers, real-time data pipelines, backend systems, and
//             modern dashboards for industrial and IoT devices.
//           </p>

//           <p className="text-gray-300 leading-relaxed mb-4">
//             I work extensively with industrial protocols (PROFINET, PROFIBUS, S7,
//             Modbus RTU/TCP) and software frameworks (Python, FastAPI, React, Docker)
//             to create reliable and scalable machine connectivity solutions.
//           </p>

//           <p className="text-gray-300 leading-relaxed">
//             My work focuses on unified APIs, OT/IT integration, automation engines,
//             and building clean software architectures that enhance system visibility,
//             performance, and reliability.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }






import { FiMail, FiLinkedin, FiGithub } from "react-icons/fi";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-[#0d0f17] min-h-screen text-white pt-0 pb-24 px-6 flex flex-col items-center"
    >
      {/* ---- TOP HEADING ---- */}
      <div className="text-center mb-14">
        <p className="inline-block px-6 py-2 bg-[#141824] text-blue-300 rounded-full text-sm mb-4">
          About Me
        </p>

        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
          Meet your next Software & Communication Engineer
        </h1>

        <p className="text-gray-400 max-w-2xl mt-4 text-lg mx-auto text-center">
          I design and develop scalable communication engines, real-time data
          systems, industrial dashboards, and automation software for Industry 4.0
          applications.
        </p>
      </div>

      {/* ---- MAIN GRID ---- */}
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12">
        {/* LEFT — PROFILE CARD */}
        <div className="bg-[#171b25] p-8 rounded-2xl border border-gray-800 shadow-xl flex flex-col items-center">
          <div className="w-44 h-44 bg-gray-700 rounded-full mb-6" />

          <h2 className="text-2xl font-semibold">Gokul R</h2>
          <p className="text-blue-400 text-lg font-medium mt-1">
            Software & Communication Engineer
          </p>

          <p className="text-gray-400 mt-2">📍 Bengaluru, India</p>

          {/* === SOCIAL ICONS UPDATED === */}
          <div className="flex gap-4 mt-6">

            {/* Email */}
            <a
              href="mailto:gokulravi925@gmail.com"
              className="bg-[#212633] p-3 rounded-lg hover:bg-[#2e3447] transition text-blue-300"
            >
              <FiMail size={22} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="bg-[#212633] p-3 rounded-lg hover:bg-[#2e3447] transition text-blue-300"
            >
              <FiLinkedin size={22} />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Gokul-6362"
              target="_blank"
              rel="noreferrer"
              className="bg-[#212633] p-3 rounded-lg hover:bg-[#2e3447] transition text-blue-300"
            >
              <FiGithub size={22} />
            </a>

          </div>
        </div>

        {/* RIGHT — ABOUT CONTENT */}
        <div className="bg-[#171b25] p-10 rounded-2xl border border-gray-800 shadow-xl">
          <h2 className="text-3xl font-semibold text-white mb-6">
            Software & Communication Engineer
          </h2>

          <p className="text-gray-300 leading-relaxed mb-4">
            I am a Software & Communication Engineer experienced in building robust
            communication layers, real-time data pipelines, backend systems, and
            modern dashboards for industrial and IoT devices.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            I work extensively with industrial protocols (PROFINET, PROFIBUS, S7,
            Modbus RTU/TCP) and software frameworks (Python, FastAPI, React, Docker)
            to create reliable and scalable machine connectivity solutions.
          </p>

          <p className="text-gray-300 leading-relaxed">
            My work focuses on unified APIs, OT/IT integration, automation engines,
            and building clean software architectures that enhance system visibility,
            performance, and reliability.
          </p>
        </div>
      </div>
    </section>
  );
}

