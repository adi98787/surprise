import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-center px-6
      bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100"
    >
      <div className="max-w-4xl mx-auto">

        {/* Small Heading */}
        <p className="text-purple-600 font-semibold text-lg md:text-xl mb-4">
          A little website made for an amazing friendship 🫶
        </p>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-5xl font-extrabold text-gray-800">
          Hey, Anuradha (Anu) 👋
          <span className="block text-purple-600 mt-2">
            This One Is For You 💜
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto mt-7 text-lg md:text-xl text-gray-600 leading-relaxed">
          Life becomes a little easier, crazier, and definitely more fun
          when I have a best friend like you.
        </p>

        <p className="max-w-2xl mx-auto mt-4 text-gray-500 leading-relaxed">
          From random conversations and stupid jokes to unforgettable
          memories, every moment with you has its own story. 😂📸
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

          <a
            href="#memories"
            className="inline-block px-8 py-3 rounded-full bg-purple-600
            text-white font-semibold hover:bg-purple-700 transition
            shadow-lg hover:shadow-xl"
          >
            Explore Our Memories 📸
          </a>

          <a
            href="#reasons"
            className="inline-block px-8 py-3 rounded-full bg-white
            text-purple-600 font-semibold border-2 border-purple-200
            hover:bg-purple-50 transition"
          >
            Why You're My Bestie 💜
          </a>

        </div>

        {/* Friendship Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mt-14">

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-md">
            <div className="text-3xl">😂</div>
            <p className="font-bold text-gray-800 mt-2">1000+</p>
            <p className="text-sm text-gray-500">Laughs</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-md">
            <div className="text-3xl">📸</div>
            <p className="font-bold text-gray-800 mt-2">(0)∞ </p>
            <p className="text-sm text-gray-500">Memories</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-md">
            <div className="text-3xl">🤝</div>
            <p className="font-bold text-gray-800 mt-2">1</p>
            <p className="text-sm text-gray-500">Bestie</p>
          </div>

        </div>

        {/* Bottom Message */}
        <p className="mt-12 text-gray-500 italic">
          "Some people come into your life and make it better.
          You're one of those people." 💫
        </p>

      </div>
    </section>
  );
}