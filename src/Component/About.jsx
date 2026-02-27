import React from "react";
import profile from "/images/saraswati pujo.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 px-6 py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50 relative overflow-hidden"
    >
      {/* Glow Orbs */}
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl top-20 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-10"></div>

      {/* Image Card */}
      <div className="relative group z-10">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-500 blur-xl opacity-30 group-hover:opacity-50 transition"></div>
        <img
          src={profile}
          alt="about"
          className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-3xl shadow-2xl border-4 border-white transform transition duration-500 group-hover:rotate-2 group-hover:scale-105"
        />
      </div>

      {/* Content Card */}
      <div className="z-10 max-w-xl bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl p-10 border border-white/40">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          About{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        <p className="text-gray-700 leading-relaxed text-lg mb-8">
          I’m a Full Stack Developer specializing in the MERN stack, focused on
          building scalable, responsive, and user-friendly web applications. I
          enjoy turning ideas into real-world products using clean UI, efficient
          backend systems, and modern technologies like React, Node.js, Express,
          and MongoDB.
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-6 text-center">
          <div className="bg-white/70 rounded-xl p-4 shadow hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-indigo-600">10+</h3>
            <p className="text-sm text-gray-600">Projects</p>
          </div>
          <div className="bg-white/70 rounded-xl p-4 shadow hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-indigo-600">5+</h3>
            <p className="text-sm text-gray-600">Years Learning</p>
          </div>
          <div className="bg-white/70 rounded-xl p-4 shadow hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-indigo-600">MERN</h3>
            <p className="text-sm text-gray-600">Stack</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
