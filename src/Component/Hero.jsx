import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import profile from "/images/saraswati pujo.jpg";

const Hero = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["MERN Stack", "React", "Full Stack"],
      typeSpeed: 80,
      backSpeed: 60,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 px-6 pt-28 bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden"
    >
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl top-20 left-10 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      <div className="max-w-xl text-center md:text-left z-10">
        <h2 className="text-lg text-gray-600 mb-2 tracking-wide">
          Hello, I'm
        </h2>

        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Shreya Sarkar
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
          a <span ref={el} className="text-indigo-600"></span> Developer
        </h2>

        <p className="text-gray-600 mb-8 leading-relaxed">
          I build modern, responsive, and scalable web applications using
          React, Node.js, Express, and MongoDB. Passionate about clean UI and
          efficient backend systems.
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          <a href="#projects"><button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow-lg hover:scale-105 hover:bg-indigo-700 transition duration-300">
            View Projects
          </button>
          </a>

          <a href="SHREYA SARKAR CV.pdf (1).pdf"><button className="px-6 py-3 rounded-xl border border-indigo-600 text-indigo-600 font-medium backdrop-blur-md bg-white/40 hover:scale-105 transition duration-300">
            Download Resume
          </button></a>
        </div>
      </div>

      <div className="relative z-10 group">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 blur-2xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

        <img
          src={profile}
          alt="profile"
          className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl border-4 border-white transform transition duration-500 group-hover:rotate-3 group-hover:scale-105"
        />
      </div>
    </section>
  );
};

export default Hero;
