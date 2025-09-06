import React from "react";

const features = [
  {
    title: "Ad-Free & Safe",
    desc: "Child-first design with privacy controls and no external ads.",
  },
  {
    title: "Rewards that Motivate",
    desc: "Stars, badges, and gentle streaks encourage healthy habits—no pressure.",
  },
  {
    title: "Offline Access",
    desc: "Download favorite sessions for calm on the go.",
  },
  {
    title: "Sleep Mode",
    desc: "Fade-out music and dim visuals help kids drift off peacefully.",
  },
  {
    title: "Classroom Friendly",
    desc: "Teacher packs with 5-minute start-of-class resets and posters.",
  },
  {
    title: "Multi-Child Profiles",
    desc: "Personalized tracks for each child in the family.",
  },
];

function Featuers() {
  return (
    <section className="bg-white py-16 md:px-18">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10 text-center">
          Built for Kids, Loved by Parents
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
            >
              <h3 className="font-bold text-lg text-gray-800 mb-2">
                {f.title}
              </h3>
              <p className="text-gray-600 text-base">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Featuers;
