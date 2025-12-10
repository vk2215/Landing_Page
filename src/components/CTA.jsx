import React from "react";

export default function CTA() {
  return (
    <section
      id="cta"
      className="py-20 bg-indigo-50 text-center"
      role="region"
      aria-label="Call to action"
    >
      <h2 className="text-3xl font-bold text-gray-900">
        Ready to Start Learning?
      </h2>
      <p className="mt-4 text-gray-600 max-w-lg mx-auto">
        Join thousands of learners upgrading their skills with NovaLearn.
      </p>
      <a
        href="#"
        className="mt-6 inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
      >
        Create Your Account
      </a>
    </section>
  );
}
