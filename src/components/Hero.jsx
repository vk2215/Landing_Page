import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="px-6 py-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center"
      role="region"
      aria-labelledby="hero-title"
    >
      {/* Text content */}
      <div>
        <h2
          id="hero-title"
          className="text-5xl font-extrabold text-gray-900 leading-tight"
        >
          Learn Anything, Anywhere
        </h2>
        <p className="mt-4 text-gray-600 max-w-lg">
          NovaLearn offers interactive courses, expert instructors, and real-world projects to help you upgrade your skills faster.
        </p>
        <div className="mt-6 flex gap-4">
          <a
            href="#cta"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Start Learning
          </a>
          <a
            href="#features"
            className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition"
          >
            Explore Features
          </a>
        </div>
      </div>

      {/* Hero image */}
      <div>
        <img
          src="/assets/hero.jpg"
          alt="Students learning online with NovaLearn platform"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
