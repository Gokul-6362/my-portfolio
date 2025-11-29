import { heroData } from "../data";

export default function Hero() {
  return (
    <section
      id="home"
      className="text-center pt-28 pb-10 bg-[#0d0f17] text-white"
    >
      <p className="text-blue-300 text-lg mb-2">{heroData.hello}</p>

      <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
        {heroData.name}
      </h1>

      <h2 className="text-3xl mt-4 font-semibold text-gray-300">
        {heroData.title}
      </h2>

      <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
        {heroData.subtitle}
      </p>
      
    </section>
  );
}
