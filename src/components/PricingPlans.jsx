import React from "react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    desc: "Perfect for new explorers",
    features: ["5 guided meditations", "2 sleep stories", "Parent starter kit"],
    button: "Get Started",
    color: "purple",
  },
  {
    name: "Premium",
    price: "₹299/mo",
    desc: "Unlock full potential",
    features: [
      "Unlimited meditations",
      "Sleep stories & calming music",
      "Printable guides for parents",
    ],
    button: "Upgrade Now",
    color: "purple",
  },
  {
    name: "Family",
    price: "₹499/mo",
    desc: "For multiple kids",
    features: [
      "4 child profiles",
      "Rewards & streaks",
      "Classroom meditation pack",
    ],
    button: "Get Family Plan",
    color: "purple",
  },
];

function PricingPlans() {
  return (
    <section className="bg-white py-16 px-18">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
          Choose Your Plan
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Start free, cancel anytime. No hidden charges.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 shadow p-8 flex flex-col items-center"
            >
              <h3 className="font-bold text-xl text-gray-900 mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-500 mb-2">{plan.desc}</p>
              <div className="text-3xl font-extrabold text-purple-600 mb-4">
                {plan.price}
              </div>
              <ul className="mb-6 space-y-2 text-left w-full">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✔</span> {f}
                  </li>
                ))}
              </ul>
              <button className="bg-purple-600 text-white font-bold py-2 px-6 rounded-full hover:bg-purple-700 transition-colors duration-300">
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingPlans;
