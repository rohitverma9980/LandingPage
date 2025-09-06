import React from "react";
import {
  FaHome,
  FaMusic,
  FaAward,
  FaClock,
  FaHeart,
  FaFire,
  FaLightbulb,
  FaBed,
  FaBullseye,
} from "react-icons/fa";
const programs = [
  {
    title: "Little Explorers (4-6)",
    desc: "Three to five-minute stories with animal Friends that teach belly-breathing, noticing sounds and gentle stretching.",
    tags: ["Cozy Corner", "Calm Music", "Sticker Badges"],
    img: "https://www.alittlesparkofjoy.com/wp-content/uploads/2023/04/angel-number-456-254x300.jpg",
  },
  {
    title: "Brave Thinkers (7-10)",
    desc: "Mindful stories, focus timers, and kindness practices that build confidence and classroom skills.",
    tags: ["Focus Timer", "Gratitude Notes", "Streak Rewards"],
    img: "https://tse1.mm.bing.net/th/id/OIP.Ce87EsOTkAIj83PmEpigAQAAAA?pid=ImgDet&w=165&h=248&c=7&dpr=1.5&o=7&rm=3",
  },
  {
    title: "Calm & Curious (11-14)",
    desc: "Longer meditations, reframing thoughts, and sleep stories for deeper rest and a more positive life.",
    tags: ["Mindset Minis", "Sleep Stories", "Goal Cards"],
    img: "https://worldinfi.com/wp-content/uploads/2018/02/What-is-the-International-Day-for-Street-Children-3-700x467.jpg",
  },
];

// A simple component to render icons for the tags
const TagIcon = ({ name }) => {
  const icons = {
    "Cozy Corner": <FaHome className="h-4 w-4 mr-2" />,
    "Calm Music": <FaMusic className="h-4 w-4 mr-2" />,
    "Sticker Badges": <FaAward className="h-4 w-4 mr-2" />,
    "Focus Timer": <FaClock className="h-4 w-4 mr-2" />,
    "Gratitude Notes": <FaHeart className="h-4 w-4 mr-2" />,
    "Streak Rewards": <FaFire className="h-4 w-4 mr-2" />,
    "Mindset Minis": <FaLightbulb className="h-4 w-4 mr-2" />,
    "Sleep Stories": <FaBed className="h-4 w-4 mr-2" />,
    "Goal Cards": <FaBullseye className="h-4 w-4 mr-2" />,
  };    
  return icons[name] || null;
};

function Program() {
  return (
    <section id="programs" className="bg-white font-sans md:px-12">
      <div className="container mx-auto px-6 py-16 sm:py-24">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Programs for Every Age
          </h2>
          <p className="text-gray-600 text-lg">
            Pick a track or mix and match. Each program grows with your child.
          </p>
        </div>

        <div className="space-y-20">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full md:w-5/12">
                <img
                  src={program.img}
                  alt={program.title}
                  className="rounded-2xl object-cover w-full h-full shadow-lg"
                />
              </div>

              <div className="w-full md:w-5/12">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-6">{program.desc}</p>
                <div className="flex flex-wrap gap-3">
                  {program.tags.map((tag) => (
                    <div
                      key={tag}
                      className="flex items-center bg-gray-50 font-bold py-2 px-1 rounded-full border border-gray-200"
                    >
                      <TagIcon name={tag} />
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Program;
