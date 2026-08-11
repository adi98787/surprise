import React, { useState } from "react";

const reasons = [
  {
    title: "Your Smile 😊",
    text: "Your smile can instantly make a boring day feel better.",
    emoji: "😊",
  },
  {
    title: "You Understand Me 🫶",
    text: "You somehow understand what I mean even when I don't explain properly.",
    emoji: "🫶",
  },
  {
    title: "You Make Me Laugh 😂",
    text: "Our random conversations and stupid jokes are impossible to forget.",
    emoji: "😂",
  },
  {
    title: "You Listen 👂",
    text: "Whenever I need someone to talk to, you are always there.",
    emoji: "💬",
  },
  {
    title: "You're Always Yourself ✨",
    text: "You never need to pretend to be someone else. That's what makes you special.",
    emoji: "✨",
  },
  {
    title: "Amazing Energy ⚡",
    text: "Your positive energy makes every moment more fun.",
    emoji: "⚡",
  },
  {
    title: "Crazy Memories 📸",
    text: "We have so many random memories that could probably fill an entire movie.",
    emoji: "📸",
  },
  {
    title: "You're My Go-To Person 🤝",
    text: "For good news, bad news, random gossip or absolutely nothing — you're my person.",
    emoji: "🤝",
  },
  {
    title: "You Never Give Up 💪",
    text: "I really admire how you keep going even when things get difficult.",
    emoji: "💪",
  },
  {
    title: "Simply Because You're You 💜",
    text: "There doesn't always need to be a reason. You're just an amazing best friend.",
    emoji: "💜",
  },
];

export default function LoveReasons() {
  const [liked, setLiked] = useState([]);
  const [randomReason, setRandomReason] = useState(null);
  const [showSurprise, setShowSurprise] = useState(false);

  const toggleLike = (index) => {
    setLiked((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const getRandomReason = () => {
    const randomIndex = Math.floor(
      Math.random() * reasons.length
    );

    setRandomReason(randomIndex);
  };

  return (
    <section
      id="reasons"
      className="py-20 px-6 bg-gradient-to-b
      from-purple-50 via-white to-pink-50"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center">

          <p className="text-purple-500 font-semibold text-lg">
            Things that make our friendship special ✨
          </p>

          <h2 className="text-4xl md:text-5xl font-bold
          text-gray-800 mt-2">
            Reasons Why You're My Bestie 💜
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            There are probably hundreds of reasons,
            but here are a few that immediately came to mind. 😄
          </p>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">

          <div className="bg-white rounded-2xl p-5 text-center shadow-md">
            <p className="text-3xl font-bold text-purple-600">
              {reasons.length}
            </p>
            <p className="text-gray-500 mt-1">
              Reasons 💜
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 text-center shadow-md">
            <p className="text-3xl font-bold text-pink-500">
              {liked.length}
            </p>
            <p className="text-gray-500 mt-1">
              Favorites ❤️
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 text-center shadow-md col-span-2 md:col-span-1">
            <p className="text-3xl font-bold text-purple-500">
              ∞
            </p>
            <p className="text-gray-500 mt-1">
              Good Memories 📸
            </p>
          </div>

        </div>

        {/* Random Button */}
        <div className="text-center mt-10">

          <button
            onClick={getRandomReason}
            className="px-7 py-3 rounded-full
            bg-purple-600 text-white font-semibold
            shadow-lg hover:bg-purple-700
            hover:scale-105 transition"
          >
            🎲 Give Me a Random Reason
          </button>

        </div>

        {/* Random Reason */}
        {randomReason !== null && (
          <div
            className="max-w-2xl mx-auto mt-8
            bg-gradient-to-r from-purple-600
            to-pink-500 text-white
            rounded-3xl p-7 text-center
            shadow-xl"
          >

            <div className="text-5xl">
              {reasons[randomReason].emoji}
            </div>

            <h3 className="text-2xl font-bold mt-3">
              {reasons[randomReason].title}
            </h3>

            <p className="mt-3 text-white/90 leading-7">
              {reasons[randomReason].text}
            </p>

            <button
              onClick={() => setRandomReason(null)}
              className="mt-5 px-5 py-2 rounded-full
              bg-white/20 hover:bg-white/30 transition"
            >
              Close ✕
            </button>

          </div>
        )}

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">

          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-3xl
              bg-white border border-purple-100
              shadow-sm hover:shadow-xl
              hover:-translate-y-2
              transition-all duration-300"
            >

              {/* Number */}
              <div
                className="absolute top-5 right-5
                w-9 h-9 rounded-full
                bg-purple-100 text-purple-600
                flex items-center justify-center
                font-bold text-sm"
              >
                {index + 1}
              </div>

              {/* Emoji */}
              <div
                className="w-14 h-14 rounded-2xl
                bg-gradient-to-br from-purple-100
                to-pink-100 flex items-center
                justify-center text-3xl
                group-hover:scale-110
                transition"
              >
                {reason.emoji}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold
              text-purple-600 mt-5">
                {reason.title}
              </h3>

              <p className="text-gray-500 mt-2 leading-7 pr-8">
                {reason.text}
              </p>

              {/* Favorite */}
              <button
                onClick={() => toggleLike(index)}
                className={`mt-5 px-5 py-2 rounded-full
                text-sm font-semibold transition
                ${
                  liked.includes(index)
                    ? "bg-pink-100 text-pink-600"
                    : "bg-gray-100 text-gray-500 hover:bg-pink-50"
                }`}
              >
                {liked.includes(index)
                  ? "❤️ Favorite"
                  : "🤍 Add Favorite"}
              </button>

            </div>
          ))}

        </div>

        {/* Surprise Section */}
        <div className="mt-16 text-center">

          <button
            onClick={() => setShowSurprise(!showSurprise)}
            className="px-8 py-4 rounded-full
            bg-pink-500 text-white
            font-bold shadow-lg
            hover:bg-pink-600
            hover:scale-105 transition"
          >
            {showSurprise
              ? "Hide Surprise 🙈"
              : "One More Thing... 🎁"}
          </button>

          {showSurprise && (
            <div
              className="mt-8 max-w-3xl mx-auto
              bg-white rounded-3xl shadow-xl
              p-8 border border-pink-100"
            >

              <div className="text-6xl">
                🥹💜
              </div>

              <h3 className="text-3xl font-bold
              text-gray-800 mt-4">
                You Are Stuck With Me!
              </h3>

              <p className="text-gray-500 mt-4
              leading-8 text-lg">
                No matter how many random arguments,
                stupid jokes, late-night conversations,
                or embarrassing moments we have...
                you're still going to be my bestie. 😂
              </p>

              <p className="mt-5 text-purple-600
              font-bold text-xl">
                Friendship Contract: PERMANENT 🤝💜
              </p>

            </div>
          )}

        </div>

        {/* Bottom */}
        <div className="text-center mt-14">

          <p className="text-gray-500 italic">
            "A best friend is one of life's greatest
            little blessings." ✨
          </p>

          <div className="flex justify-center gap-3 mt-5 text-2xl">
            <span>🤝</span>
            <span>😂</span>
            <span>📸</span>
            <span>💜</span>
            <span>✨</span>
          </div>

        </div>

      </div>
    </section>
  );
}