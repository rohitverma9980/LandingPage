// src/components/Home.jsx

import React from "react";
import { FaBrain, FaRegSmileBeam, FaRegMoon, FaRegHeart } from "react-icons/fa";

function Home() {
  return (
    <section id="home" className="bg-white pt-24 pb-16 md:px-18 px-5">
      <div className="container mx-auto  flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side */}
        <div className="flex-1">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 font-semibold px-4 py-1.5 rounded-full mb-5">
            <span role="img" aria-label="rainbow">
              🌈
            </span>
            <span>Calm Minds, Happy Hearts</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Mindfulness & Meditation for Kids (4–14)
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl">
            Fun, story-based meditations that build focus, kindness, and
            confidence.
            <br />
            Safe, ad-free, and crafted with child-development experts.
          </p>
          <div className="flex gap-4 mb-8">
            <button className="bg-purple-600 text-white font-bold py-3 px-8 rounded-full hover:bg-purple-700 transition duration-300">
              Start Free Trial
            </button>
            <button className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 transition duration-300">
              Explore Programs
            </button>
          </div>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-white rounded-xl shadow border px-6 py-4 flex flex-col items-center min-w-[120px]">
              <span className="text-2xl mb-1" role="img" aria-label="brain">
                🧠
              </span>
              <span className="text-xs text-gray-500">Improves</span>
              <span className="font-bold text-lg text-gray-900">Focus</span>
            </div>
            <div className="bg-white rounded-xl shadow border px-6 py-4 flex flex-col items-center min-w-[120px]">
              <span className="text-2xl mb-1" role="img" aria-label="smile">
                😊
              </span>
              <span className="text-xs text-gray-500">Reduces</span>
              <span className="font-bold text-lg text-gray-900">Stress</span>
            </div>
            <div className="bg-white rounded-xl shadow border px-6 py-4 flex flex-col items-center min-w-[120px]">
              <span className="text-2xl mb-1" role="img" aria-label="moon">
                😴
              </span>
              <span className="text-xs text-gray-500">Better</span>
              <span className="font-bold text-lg text-gray-900">Sleep</span>
            </div>
            <div className="bg-white rounded-xl shadow border px-6 py-4 flex flex-col items-center min-w-[120px]">
              <span className="text-2xl mb-1" role="img" aria-label="heart">
                ❤️
              </span>
              <span className="text-xs text-gray-500">Builds</span>
              <span className="font-bold text-lg text-gray-900">Empathy</span>
            </div>
          </div>
        </div>
        {/* Right Side */}
        <div className="flex-1 flex justify-center items-center ">
          <div className="bg-gray-100 rounded-3xl w-full max-w-lg h-[400px] flex items-center justify-center relative">
            <div className="absolute md:mt-70 top-2 left-2 w-80 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 text-lg">
                Today's Journey
              </h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-center gap-2">
                  <span role="img" aria-label="dragon">
                    🐉
                  </span>{" "}
                  Dragon Breath{" "}
                  <span className="text-sm text-gray-500">(3 min)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span role="img" aria-label="butterfly">
                    🦋
                  </span>{" "}
                  Butterfly Body Scan{" "}
                  <span className="text-sm text-gray-500">(5 min)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span role="img" aria-label="moon">
                    🌙
                  </span>{" "}
                  Sleep Story: Star Boat{" "}
                  <span className="text-sm text-gray-500">(7 min)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
