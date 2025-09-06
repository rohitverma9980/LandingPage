// src/components/WhySection.jsx

import React from "react";

// Card ka data ek array mein rakha hai taaki code saaf rahe
const featuresData = [
  {
    tag: "Story Meditations",
    title: "Guided Adventures",
    description:
      "Short, age-wise journeys that help kids calm their bodies and name their feelings.",
    tagColor: "green",
  },
  {
    tag: "Anytime Calm",
    title: "Tools for Big Feelings",
    description:
      'Quick "reset" audios for anger, worry, pre-exam jitters, and bedtime battles.',
    tagColor: "blue",
  },
  {
    tag: "Parent Hub",
    title: "Guides & Routines",
    description:
      "Weekly tips, printable charts, and simple routines you can use at home or school.",
    tagColor: "teal",
  },
];

// Card ke tag ke liye color styles
const tagColors = {
  green: "bg-green-100 text-green-800",
  blue: "bg-blue-100 text-blue-800",
  teal: "bg-teal-100 text-teal-800",
};

const FeatureCard = ({ tag, title, description, tagColor }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
    <div className="mb-4">
      <span
        className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${tagColors[tagColor]}`}
      >
        {tag}
      </span>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

function WhySection() {
  return (
    <section id="why" className="bg-slate-50 py-16 sm:py-24 md:px-18">
      <div className="container mx-auto px-6">
        <div className=" max-w-3xl mx-auto mb-12 ">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Mindery Kids?
          </h2>
          <p className="text-lg text-gray-600">
            Children learn best through play and stories. Our sessions blend
            gentle breathing, guided imagery, and music to make mindfulness
            enjoyable and effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <FeatureCard
              key={index}
              tag={feature.tag}
              title={feature.title}
              description={feature.description}
              tagColor={feature.tagColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhySection;
