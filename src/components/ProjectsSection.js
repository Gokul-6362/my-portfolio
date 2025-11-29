



import { useState } from "react";

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState("company");

  return (
    <section
      id="projects"
      className="bg-[#0d0f17] text-white py-5 px-6 scroll-mt-24"
    >
      {/* TITLE */}
      <h1 className="text-center text-4xl font-bold bg-gradient-to-r 
                     from-purple-400 to-blue-400 text-transparent bg-clip-text mb-10">
        Projects
      </h1>

      {/* TABS */}
      <div className="flex justify-center gap-4 mb-12">
        <button
          onClick={() => setActiveTab("company")}
          className={`px-6 py-3 rounded-xl text-sm font-semibold transition 
            ${activeTab === "company" ? "bg-purple-600 text-white" : "bg-[#141824] text-gray-300"}`}
        >
          Company Projects
        </button>

        <button
          onClick={() => setActiveTab("personal")}
          className={`px-6 py-3 rounded-xl text-sm font-semibold transition 
            ${activeTab === "personal" ? "bg-purple-600 text-white" : "bg-[#141824] text-gray-300"}`}
        >
          Personal Projects
        </button>
      </div>

      {/* PROJECT LIST */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

        {/* ================= COMPANY PROJECTS ================= */}
        {activeTab === "company" && (
          <>
            <ProjectCard
              title="Universal Machine Communication & Monitoring Platform"
              desc="Engineered an industrial communication engine supporting Modbus RTU/TCP, PROFINET, S7, MQTT, CoAP, and custom parsers. Built real-time data pipelines in Python + FastAPI with a React dashboard for live machine health, communication errors, and analytics."
              tech={["Python", "FastAPI", "Modbus", "PROFINET", "S7", "MQTT", "CoAP", "React", "Tailwind CSS"]}
            />

            <ProjectCard
              title="Cost Estimation Software"
              desc="Developed a full-stack cost-estimation engine with custom formula automation, workflow logic, and a React + Electron UI. Fully containerized using Docker (frontend, backend, DB) for multi-client deployment."
              tech={["FastAPI", "React", "Electron", "Docker", "PostgreSQL"]}
            />

            <ProjectCard
              title="Energy Monitoring Dashboard with Hardware Integration"
              desc="Built a live energy monitoring system using CT sensors, Modbus RTU energy meters, and Raspberry Pi as the communication gateway. Created REST APIs, PostgreSQL/TimescaleDB storage, and a React dashboard for real-time analytics."
              tech={["RS-485", "Modbus RTU", "FastAPI", "PostgreSQL", "TimescaleDB", "React"]}
            />

            <ProjectCard
              title="Multi-Machine Energy Meter Integration for BEL"
              desc="Integrated 14 industrial machines with PLC + Modbus energy meters. Installed CTs, meters, wiring channels, and built PLC logic + Python pipeline to store data in PostgreSQL for dashboards."
              tech={["PLC", "Modbus", "Python", "PostgreSQL"]}
            />

            <ProjectCard
              title="Vehicle Loading Optimization System with 3D Visualization"
              desc="Created a space-optimization engine using heuristic algorithms and a 3D visualization module for box placement simulation in vehicles—improving logistic efficiency."
              tech={["3D Visualization", "Algorithms", "React", "FastAPI"]}
            />
          </>
        )}

        {/* ================= PERSONAL PROJECTS ================= */}
        {activeTab === "personal" && (
          <>
            <ProjectCard
              title="Bank Management System — Java Full Stack"
              desc="Developed a full Java/J2EE backend with JDBC + MySQL, and built a modern frontend using HTML, CSS, JS, and React. Supports account management, authentication, and secure transactions."
              tech={["Java", "J2EE", "JDBC", "MySQL", "React", "HTML/CSS/JS"]}
            />
          </>
        )}
      </div>
    </section>
  );
}

/* ================= SINGLE PROJECT CARD ================= */
function ProjectCard({ title, desc, tech }) {
  const defaultImage =
    "https://via.placeholder.com/600x300/1e1e2e/ffffff?text=Project+Preview";

  return (
    <div className="bg-[#141824] border border-gray-700 rounded-2xl p-8 shadow-xl">

      {/* IMAGE */}
      <img
        src={defaultImage}
        alt={title}
        className="w-full h-48 object-cover rounded-xl mb-5 border border-gray-600"
      />

      {/* TITLE */}
      <h2 className="text-2xl font-semibold text-blue-300 mb-3">{title}</h2>

      {/* DESCRIPTION */}
      <p className="text-gray-300 leading-relaxed mb-4">{desc}</p>

      {/* TAGS */}
      <div className="flex flex-wrap gap-2 mt-4">
        {tech.map((t, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-purple-700/30 text-purple-300 text-xs rounded-lg border border-purple-600/40"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
