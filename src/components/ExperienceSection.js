export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#0d0f17] text-white py-10 px-6 scroll-mt-28"
    >
      {/* TOP BADGE */}
      <div className="text-center mb-10">
        <p className="inline-block px-6 py-2 bg-[#141824] text-blue-300 rounded-full text-sm">
          Work Experience
        </p>
      </div>

      {/* MAIN HEADING */}
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r 
                     from-purple-400 to-blue-400 text-transparent bg-clip-text">
        Building the future<br />one deployment at a time
      </h1>

      <p className="text-center text-gray-400 max-w-2xl mx-auto mt-4 text-lg">
        2+ years of transforming industrial automation & machine connectivity 
        by delivering scalable communication engines, efficient pipelines, and 
        high-performance backend architectures.
      </p>

      {/* EXPERIENCE CARD */}
      <div
        className="max-w-5xl mx-auto mt-16 bg-[#141824] border border-gray-800 
                   rounded-2xl p-10 shadow-xl"
      >
        {/* ROLE & COMPANY */}
        <div className="flex items-start gap-6">
          <div className="bg-blue-600/20 text-blue-400 p-3 rounded-xl text-3xl">
            💼
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Software & Communication Engineer</h2>
            <p className="text-blue-300 mt-1">CMTI</p>
            <p className="text-gray-400 text-sm mt-1">April 2024 – Present</p>
          </div>
        </div>

        {/* JOB DESCRIPTION */}
        <p className="text-gray-300 leading-relaxed mt-6">
          Designed and developed scalable communication systems for industrial machines,
          building real-time data engines, automation services, and OT-IT integrated platforms
          using protocols like PROFINET, EtherCAT, S7, and Modbus.
        </p>

        <p className="text-gray-300 leading-relaxed mt-4">
          Created unified APIs, device dashboards, Python-based engines, and machine monitoring
          pipelines that improved reliability, reduced downtime, and enabled Industry 4.0 visibility.
        </p>

        {/* TAG GRID */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <TagCard
            icon="⚙️"
            title="Industrial Automation"
            text="PLC communication & machine integration"
          />

          <TagCard
            icon="📡"
            title="Protocols"
            text="PROFINET, EtherCAT, S7, Modbus"
          />

          <TagCard
            icon="💻"
            title="Backend & APIs"
            text="FastAPI, Python, REST APIs"
          />

          <TagCard
            icon="📊"
            title="Data Systems"
            text="PostgreSQL, TimescaleDB"
          />

          <TagCard
            icon="🚀"
            title="DevOps"
            text="Docker, CI/CD, Git"
          />

          <TagCard
            icon="📈"
            title="Monitoring"
            text="Dashboards & logging pipelines"
          />
        </div>
      </div>
    </section>
  );
}

/* Small tag card component */
function TagCard({ icon, title, text }) {
  return (
    <div className="bg-[#171b25] border border-gray-700 rounded-xl p-5 flex gap-4 items-center">
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-white font-semibold">{title}</p>
        <p className="text-gray-400 text-sm">{text}</p>
      </div>
    </div>
  );
}
