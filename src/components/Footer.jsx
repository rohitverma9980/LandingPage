import React from "react";

function Footer() {
  return (
    <footer className="bg-white pt-8 md:px-18 mb-5">
      <div className="container mx-auto px-6">
        {/* Parent & Teacher Hub */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 mb-12 shadow">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Parent & Teacher Hub
          </h2>
          <p className="text-gray-600 mb-4">
            Practical guides, printable routines, and progress insights so you
            can support mindfulness at home and school.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-purple-100 text-purple-700 font-bold py-2 px-4 rounded-full">
              📥 Download Starter Kit (PDF)
            </button>
            <button className="bg-blue-100 text-blue-700 font-bold py-2 px-4 rounded-full">
              🗓 7-Day Calm Plan
            </button>
            <button className="bg-green-100 text-green-700 font-bold py-2 px-4 rounded-full">
              🧑‍🏫 Classroom Pack
            </button>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            What Families Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-xl mb-2">★★★★★</div>
              <p className="text-gray-700 mb-2">
                “Bedtime is finally peaceful. My 6-year-old asks for the Star
                Boat story every night.”
              </p>
              <div className="text-gray-500 text-sm">
                — Priya, Mom of 6-year-old
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-xl mb-2">★★★★★</div>
              <p className="text-gray-700 mb-2">
                “The 5-minute ‘reset’ before homework has been a game changer
                for focus.”
              </p>
              <div className="text-gray-500 text-sm">
                — Ravi, Dad of 10-year-old
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="text-xl mb-2">★★★★★</div>
              <p className="text-gray-700 mb-2">
                “Our class uses the breathing games after lunch. Kids come back
                calm and ready.”
              </p>
              <div className="text-gray-500 text-sm">
                — Anika, Grade 4 Teacher
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="mb-4">
              <div className="font-bold text-gray-800">
                What ages is this for?
              </div>
            </div>
            <div className="mb-4">
              <div className="font-bold text-gray-800">
                How long are the sessions?
              </div>
            </div>
            <div className="mb-4">
              <div className="font-bold text-gray-800">
                Is it safe and ad-free?
              </div>
              <div className="text-gray-600">
                Yes. We designed this for children. No external ads, clear
                privacy options, and parent controls.
              </div>
            </div>
            <div>
              <div className="font-bold text-gray-800">Can schools use it?</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 mb-12 shadow text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Start Your Child’s Mindfulness Journey
          </h2>
          <p className="text-gray-600 mb-4">
            Try it free. Build calm, focus, and kindness—one small practice a
            day.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-purple-600 text-white font-bold py-2 px-6 rounded-full">
              Create Account
            </button>
            <button className="bg-green-500 text-white font-bold py-2 px-6 rounded-full">
              Download App
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <div className="flex items-center gap-2 mb-2 md:mb-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 via-pink-500 to-purple-600"></div>
            <span className="font-bold text-gray-800">Topmind Care</span>
            <span className="ml-2">
              Mindfulness for growing minds. © 2025 Mindery Kids.
            </span>
          </div>
          <div className="flex gap-4 mb-2 md:mb-0">
            <span>Contact:</span>
            <a href="#" className="text-purple-600 hover:underline">
              Instagram
            </a>
            <a href="#" className="text-purple-600 hover:underline">
              YouTube
            </a>
            <a href="#" className="text-purple-600 hover:underline">
              X
            </a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-purple-600 hover:underline">
              Privacy
            </a>
            <a href="#" className="text-purple-600 hover:underline">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
