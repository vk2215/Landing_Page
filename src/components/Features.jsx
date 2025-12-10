import React from "react";
import features from "../data/features.json";

export default function Features() {
  return (
    <section
      id="features"
      className="px-6 py-20 max-w-7xl mx-auto"
      role="region"
      aria-labelledby="features-title"
    >
      <h2
        id="features-title"
        className="text-3xl font-bold text-gray-900"
      >
        Key Features
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {features.map((feature, index) => (
          <article
            key={index}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={feature.icon}
              alt={`${feature.title} icon`}
              className="w-12 h-12"
            />
            <h3 className="mt-4 font-semibold text-lg text-gray-900">{feature.title}</h3>
            <p className="mt-2 text-gray-600 text-sm">{feature.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
