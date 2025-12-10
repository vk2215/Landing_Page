import React from "react";

export default function Navbar() {
  return (
    <nav
      className="flex items-center justify-between px-6 py-4 bg-white shadow-md max-w-7xl mx-auto"
      role="navigation"
      aria-label="Main navigation"
    >
      <h1 className="text-2xl font-bold text-indigo-600">NovaLearn</h1>

      {/* Navigation Links */}
      <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
        <li>
          <a href="#features">Features</a>
        </li>
        <li>
          <a href="#courses">Courses</a>
        </li>
        <li>
          <a href="#testimonials">Testimonials</a>
        </li>
      </ul>

      {/* CTA Button */}
      <a
        href="#cta"
        className="hidden md:inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"
      >
        Get Started
      </a>
    </nav>
  );
}
