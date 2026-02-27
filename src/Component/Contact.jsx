import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50 relative overflow-hidden"
    >
      {/* Glow Orbs */}
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 gap-12 items-center">
        {/* Left Text */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let’s <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Connect</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-md">
            Have a project in mind, want to collaborate, or just say hi? Drop me a
            message and I’ll get back to you soon
          </p>

          <div className="space-y-3 text-gray-700">
            <p>📧 sarkarshreya593@gmail.com</p>
            <p>📍 India</p>
            <p>💼 Open to full-time & freelance work</p>
          </div>
        </div>

        {/* Glass Form */}
        <form className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl rounded-3xl p-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 rounded-xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 rounded-xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />

          <textarea
            rows="4"
            placeholder="Write your message..."
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-[1.02] hover:shadow-xl transition-transform"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
