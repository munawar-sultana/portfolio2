"use client";
import Image from "next/image";

const Home = () => {
  return (
    <section className="text-center">
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-indigo-500 mb-6">
          <Image src="/munawar.jpg" alt="Munawar Sultana" fill className="object-cover" />
        </div>

        <h1 className="text-4xl font-bold text-indigo-600 mb-3">
          Hi, I'm Munawar Sultana 👋
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl leading-relaxed">
          A passionate <b>Web Developer</b> crafting modern, responsive, and elegant web applications
          using <b>Next.js</b>, <b>TypeScript</b>, and <b>Tailwind CSS</b>.
        </p>

        <div className="mt-6">
          <a
            href="/contact"
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow hover:scale-105 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
