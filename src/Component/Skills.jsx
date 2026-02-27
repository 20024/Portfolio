import React from "react";

const skills = [
  { name: "HTML", value: 85 },
  { name: "CSS", value: 90 },
  { name: "JavaScript", value: 80 },
  { name: "React", value: 75 },
  { name: "Tailwind CSS", value: 85 },
  { name: "Node.js", value: 70 },
  { name: "Express.js", value: 70 },
  { name: "MongoDB", value: 70 },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50 relative overflow-hidden"
    >
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <h2 className="text-4xl md:text-5xl font-bold mb-14 z-10">
        My{" "}
        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Skills
        </span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-7xl z-10 place-items-center">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="group bg-white/60 backdrop-blur-xl rounded-3xl shadow-lg p-7 w-44 flex flex-col items-center border border-white/40 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="relative w-24 h-24 mb-5">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(from 180deg, #6366f1 ${
                    skill.value * 3.6
                  }deg, #e5e7eb 0deg)`,
                }}
              ></div>

              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center text-indigo-600 font-semibold text-lg shadow-inner">
                {skill.value}%
              </div>
            </div>

            <span className="text-sm font-medium text-gray-700 text-center">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
