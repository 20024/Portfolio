import React from "react";
import { Briefcase } from "lucide-react";

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen px-6 py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50 flex flex-col items-center relative overflow-hidden"
    >
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <h2 className="text-4xl md:text-5xl font-bold mb-16 z-10">
        My{" "}
        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Experience
        </span>
      </h2>

      <div className="relative max-w-4xl w-full z-10 space-y-16">
        <div className="absolute left-6 top-0 h-full w-1 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full hidden sm:block"></div>

        <div className="relative pl-16">
          <div className="absolute left-0 top-6 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
            <Briefcase className="text-white w-6 h-6" />
          </div>

          <div className="group bg-white/60 backdrop-blur-xl rounded-3xl shadow-lg border border-white/40 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-1">
              Frontend Developer
            </h3>
            <p className="text-indigo-600 font-medium mb-2">
              Meliodus Software Solution Private Limited(OPC) · 6 Months
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              Built responsive and modern web interfaces using React and Tailwind CSS.
              Transformed Figma designs into pixel-perfect UI components,
              collaborated with backend teams, and optimized frontend performance
              for better user experience.
            </p>

            <div className="flex flex-wrap gap-2">
              {["React","CSS", "Tailwind CSS", "Figma", "UI Design", "Git"].map(
                (skill, i) => (
                  <span
                    key={i}
                    className="text-xs bg-indigo-100/70 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200/50"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="relative pl-16">
          <div className="absolute left-0 top-6 w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg">
            <Briefcase className="text-white w-6 h-6" />
          </div>

          <div className="group bg-white/60 backdrop-blur-xl rounded-3xl shadow-lg border border-white/40 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-1">
              Web Development Intern
            </h3>
            <p className="text-indigo-600 font-medium mb-2">
              TCM Stunner · 3 Months
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              Assisted in developing and maintaining responsive websites.
              Worked on frontend UI enhancements, improved layout structures,
              and collaborated with designers to implement clean and modern
              user interfaces.
            </p>

            <div className="flex flex-wrap gap-2">
              {["React","HTML", "CSS","Tailwind", "JavaScript", "Responsive Design", "Gitlab"].map(
                (skill, i) => (
                  <span
                    key={i}
                    className="text-xs bg-indigo-100/70 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200/50"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
