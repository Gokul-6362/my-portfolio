import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const active = useActiveSection();

  const linkClass = (id) =>
    `hover:text-blue-400 transition ${
      active === id ? "text-blue-400 font-semibold" : "text-gray-300"
    }`;

  return (
    <nav className="w-full bg-[#0d0f17] text-white px-10 py-5 flex justify-between items-center fixed top-0 z-50 border-b border-gray-800">
      <h1 className="text-xl font-semibold">Gokul R</h1>

      <div className="flex gap-8 text-lg">
        <a href="#home" className={linkClass("home")}>Home</a>
        <a href="#about" className={linkClass("about")}>About</a>
        <a href="#skills" className={linkClass("skills")}>Skills</a>
        <a href="#experience" className={linkClass("experience")}>Experience</a>
        <a href="#projects" className={linkClass("projects")}>Projects</a>
        <a href="#contact" className={linkClass("contact")}>Contact</a>
      </div>
    </nav>
  );
}
