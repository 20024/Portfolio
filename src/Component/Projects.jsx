import React from "react";

const projects = [
  {
    title: "Library Management System",
    description:
      "Full-stack MERN application with book borrowing, user/admin dashboards, authentication, role-based access, due dates, and fine management.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/20024/Library_management",
    live: "",
  },
  {
    title: "Sweet Restro",
    description:
      "Modern sweets store website with product listings, cart UI, booking modal, sliders, and responsive Tailwind-based design.",
    tech: ["React", "Tailwind CSS", "React Slick"],
    github: "https://github.com/20024/sweet_restro",
    live: "",
  },
  {
    title: "Recipe Book",
    description:
      "Recipe management web app where users can browse, add, edit, and save recipes with clean UI and responsive layout.",
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/20024/recipie-book",
    live: "",
  },
  {
    title: "Admin Dashboard",
    description:
      "Responsive admin dashboard with charts, tables, authentication layout, and role-based UI components.",
    tech: ["React", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/20024/Dashboard",
    live: "",
  },
  {
    title: "Zomato Clone",
    description:
      "Frontend clone of Zomato with restaurant listings, UI cards, responsive layout, and smooth navigation experience.",
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/20024/Zomato",
    live: "",
  },
  {
    title: "Gym Web",
    description:
      "Fitness website showcasing gym services, trainers, pricing plans, and responsive layouts with clean UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/20024/Gym-Web",
    live: "",
  },
  {
    title: "Restaurant Website",
    description:
      "Modern restaurant landing page with menu sections, hero banners, responsive layout, and UI animations.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/20024/restro-web",
    live: "",
  },
  {
    title: "Catch-Up",
    description:
      "JavaScript-based mini application focused on logic building and UI interaction handling.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/20024/catch-up",
    live: "",
  },
  {
    title: "Tic Tac Toe Game",
    description:
      "Interactive Tic Tac Toe game with turn logic, win detection, reset functionality, and responsive UI.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/20024/Tic-Tac-Toe-Game",
    live: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50 flex flex-col items-center relative overflow-hidden"
    >  
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <h2 className="text-4xl md:text-5xl font-bold mb-14 z-10">
        My{" "}
        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Projects
        </span>
      </h2>

      <div className="max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-12 z-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-white/60 backdrop-blur-xl rounded-3xl shadow-lg border border-white/40 hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 flex flex-col overflow-hidden"
          >
            <div className="h-40 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 font-semibold text-lg">
              Project Preview
            </div>

            <div className="p-7 flex flex-col justify-between flex-1">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-indigo-100/70 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition"
                >
                  GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg text-sm font-medium border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
