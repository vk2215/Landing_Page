import React from "react";
import testimonials from "../data/testimonials.json";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="px-6 py-20 max-w-7xl mx-auto"
      role="region"
      aria-labelledby="testimonials-title"
    >
      <h2
        id="testimonials-title"
        className="text-3xl font-bold text-gray-900"
      >
        What Our Students Say
      </h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {testimonials.map((testimonial, index) => (
          <article
            key={index}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={testimonial.avatar}
              alt={`${testimonial.name} avatar`}
              className="w-12 h-12 rounded-full"
            />
            <p className="mt-4 italic text-gray-600">“{testimonial.quote}”</p>
            <p className="mt-4 font-semibold text-gray-900">{testimonial.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
