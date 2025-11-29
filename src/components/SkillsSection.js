import {
  FaServer,
  FaDatabase,
  FaCode,
  FaNetworkWired,
  FaTools,
  FaBolt,       // used instead of SiPowerbi (which doesn’t exist)
} from "react-icons/fa";

import {
  SiFastapi,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiPython,
} from "react-icons/si";

import { TbDeviceDesktopCode } from "react-icons/tb";
import { GiGears } from "react-icons/gi";

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-[#0d0f17] text-white py-0 px-8">

      {/* Small Title */}
      <div className="text-center mb-6">
        <p className="inline-block px-6 py-2 bg-[#141824] text-blue-300 rounded-full text-sm">
          Technical Expertise
        </p>
      </div>

      {/* Main Title */}
      <h2 className="text-3xl font-semibold text-center text-gray-200">
        Skills & Technologies
      </h2>

      <p className="text-center text-gray-400 max-w-3xl mx-auto mt-3">
        A blend of industrial communication, backend engineering, frontend development,
        database systems, and automation workflows.
      </p>

      {/* ================= BACKEND & SYSTEM ================= */}
      <h3 className="text-2xl font-semibold mt-16 mb-6 text-blue-300 flex items-center gap-3">
        <FaServer className="text-blue-400" /> Backend & System Development
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCard
          icon={<FaCode />}
          title="Java & Enterprise Backend"
          items={["Java", "JDBC", "Servlets", "JSP", "OOPS", "Spring boot"]}
        />
        <SkillCard
          icon={<SiFastapi />}
          title="FastAPI & Python Backend"
          items={["FastAPI", "Pydantic", "REST APIs", "Async Python"]}
        />
        <SkillCard
          icon={<TbDeviceDesktopCode />}
          title="API & System Development"
          items={["REST API Design", "Microservices", "Postman", "Swagger/OpenAPI"]}
        />
      </div>

      {/* ================= DATABASE TECHNOLOGIES ================= */}
      <h3 className="text-2xl font-semibold mt-16 mb-6 text-blue-300 flex items-center gap-3">
        <FaDatabase className="text-blue-400" /> Database Technologies
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCard
          icon={<SiPostgresql />}
          title="PostgreSQL"
          items={["Query Optimization", "Stored Procedures", "TimescaleDB"]}
        />
        <SkillCard
          icon={<SiMysql />}
          title="MySQL"
          items={["Joins", "Indexes", "Triggers"]}
        />
        <SkillCard
          icon={<FaDatabase />}
          title="SQL Server"
          items={["SQL Queries", "Functions", "Data Modeling"]}
        />
      </div>

      {/* ================= FRONTEND DEVELOPMENT ================= */}
      <h3 className="text-2xl font-semibold mt-16 mb-6 text-blue-300 flex items-center gap-3">
        <FaCode className="text-blue-400" /> Frontend Development
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCard
          icon={<SiJavascript />}
          title="JavaScript"
          items={["ES6+", "Async Programming", "API Handling"]}
        />
        <SkillCard
          icon={<SiReact />}
          title="React"
          items={["Components", "Hooks", "State Management"]}
        />
        <SkillCard
          icon={<SiTailwindcss />}
          title="Tailwind CSS"
          items={["Responsive UI", "Utility Styling"]}
        />
      </div>

      {/* ================= INDUSTRIAL COMMUNICATION ================= */}
      <h3 className="text-2xl font-semibold mt-16 mb-6 text-blue-300 flex items-center gap-3">
        <FaNetworkWired className="text-blue-400" /> Industrial Communication Protocols
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCard
          icon={<GiGears />}
          title="Industrial Protocols"
          items={["PROFINET", "EtherCAT", "S7", "Modbus RTU/TCP"]}
        />
        <SkillCard
          icon={<FaTools />}
          title="Machine Data Acquisition"
          items={["Edge Device Integration", "PLC Communication"]}
        />
        <SkillCard
          icon={<SiPython />}
          title="Python Engines"
          items={["SOEM", "PyModbus", "Snap7 (basic)"]}
        />
      </div>

      {/* ================= AUTOMATION & SCRIPTING ================= */}
      <h3 className="text-2xl font-semibold mt-16 mb-6 text-blue-300 flex items-center gap-3">
        <GiGears className="text-blue-400" /> Automation & Scripting
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCard
          icon={<SiPython />}
          title="Python Automation"
          items={["Automation Scripts", "Data Processing"]}
        />
        <SkillCard
          icon={<FaBolt />}
          title="Scripting"
          items={["Bash", "Shell", "PowerShell"]}
        />
        <SkillCard
          icon={<FaTools />}
          title="DevOps Tools"
          items={["Docker", "Git", "CI/CD Pipelines"]}
        />
      </div>

    </section>
  );
}

/* ================= CARD COMPONENT ================= */
function SkillCard({ icon, title, items }) {
  return (
    <div className="bg-[#141824] p-6 rounded-2xl border border-gray-700 hover:scale-[1.02] transition-all shadow-lg">
      <div className="text-4xl mb-4 text-blue-400">{icon}</div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>

      <ul className="text-gray-400 space-y-1">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
