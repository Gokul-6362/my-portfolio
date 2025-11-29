// src/components/Footer.js
import { FiMail, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[#0b0c10] text-gray-300 py-12 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-blue-400 flex items-center justify-center text-white font-bold">
            GR
          </div>

          <div>
            <div className="text-white font-semibold">Gokul R</div>
            <div className="text-sm text-gray-400">Software & Communication Engineer</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="mailto:your.email@example.com" className="p-3 rounded-full bg-[#141824] hover:bg-[#1a2130] transition">
            <FiMail />
          </a>
          <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-[#141824] hover:bg-[#1a2130] transition">
            <FiLinkedin />
          </a>
          <a href="https://github.com/yourhandle" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-[#141824] hover:bg-[#1a2130] transition">
            <span className="text-sm">{"</>"}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
