export default function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#0d0f17] text-white py-24 px-6 scroll-mt-24"
    >
      {/* TOP BADGE */}
      <div className="text-center mb-6">
        <p className="inline-block px-6 py-2 bg-[#141824] text-blue-300 rounded-full text-sm">
          Education
        </p>
      </div>

      {/* MAIN TITLE */}
      <h1
        className="text-center text-4xl font-bold bg-gradient-to-r 
                   from-purple-400 to-blue-400 text-transparent bg-clip-text"
      >
        Academic <br /> foundation
      </h1>

      {/* CARD */}
      <div
        className="max-w-4xl mx-auto mt-16 bg-[#141824] border border-gray-800 
                   rounded-2xl p-10 shadow-xl"
      >
        <div className="flex items-start gap-6">

          {/* ICON */}
          <div className="bg-blue-600/20 text-blue-400 p-4 rounded-2xl text-4xl">
            🎓
          </div>

          {/* TEXT */}
          <div>
            <h2 className="text-2xl font-semibold">Bachelor of Engineering</h2>

            <p className="text-blue-300 mt-1">
              Electronics & Communication Engineering
            </p>

            <p className="text-gray-400 mt-1 text-sm">
              Dr. Ambedkar Institute of Technology, Bengaluru
            </p>

            <p className="text-gray-500 text-sm mt-1">2019 – 2023</p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-300 leading-relaxed mt-6">
          Built strong fundamentals in electronic circuits, communication
          systems, programming, embedded technologies, and engineering
          mathematics. This academic background enables me to design reliable
          industrial communication systems, understand machine interfaces,
          and architect scalable backend solutions.
        </p>
      </div>
    </section>
  );
}
