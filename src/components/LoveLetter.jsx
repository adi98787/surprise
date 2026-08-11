import React, { useState } from "react";

const friendshipMessages = [
  "Life is a lot more fun when you have a best friend like you. 😂💜",

  "Thank you for being the person I can laugh with, talk to, annoy, and still call my bestie. 🫶",

  "Some friendships are just special. Ours is definitely one of them. ✨",

  "We may not have everything figured out, but at least we have plenty of stupid memories to laugh about. 😂",

  "No matter how busy life gets, I hope our friendship always stays the same. 🤝💜",

  "A best friend is someone who knows how weird you are and still chooses to stay. Congratulations, you're stuck with me! 😂",
];

export default function LoveLetter() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(friendshipMessages[0]);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  const generateMessage = () => {
    const randomIndex = Math.floor(
      Math.random() * friendshipMessages.length
    );

    setMessage(friendshipMessages[randomIndex]);
    setOpen(true);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.log("Copy failed");
    }
  };

  return (
    <section
      id="letter"
      className="py-20 px-6 bg-gradient-to-br
      from-purple-50 via-white to-pink-50"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Small heading */}
        <p className="text-purple-500 font-semibold text-lg">
          Something I wanted to say... 💭
        </p>

        {/* Main heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
          A Little Note For My Bestie 💌
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Because sometimes a simple message can remind someone
          how much their friendship means. 💜
        </p>

        {/* Letter Card */}
        <div
          className={`mt-10 bg-white rounded-3xl shadow-xl
          border border-purple-100 overflow-hidden
          transition-all duration-500
          ${open ? "shadow-2xl" : ""}`}
        >

          {/* Letter Header */}
          <div
            className="bg-gradient-to-r from-purple-500
            to-pink-500 text-white p-6"
          >
            <div className="text-5xl">
              {open ? "💌" : "📨"}
            </div>

            <h3 className="text-2xl font-bold mt-3">
              {open ? "A Message For You" : "You Have A Message"}
            </h3>

            <p className="text-white/80 mt-1">
              From your annoying but awesome friend 😎
            </p>
          </div>

          {/* Buttons */}
          <div className="p-6 flex flex-wrap justify-center gap-3">

            <button
              onClick={() => setOpen(!open)}
              className="px-7 py-3 rounded-full
              bg-purple-600 text-white font-semibold
              hover:bg-purple-700 transition
              shadow-md hover:shadow-lg"
            >
              {open ? "Close Note 📪" : "Open My Note 💌"}
            </button>

            <button
              onClick={generateMessage}
              className="px-7 py-3 rounded-full
              bg-pink-100 text-pink-600 font-semibold
              hover:bg-pink-200 transition"
            >
              Give Me Another 🎲
            </button>

          </div>

          {/* Letter Content */}
          {open && (
            <div className="px-6 pb-8">

              <div
                className="relative text-left
                bg-gradient-to-br from-purple-50
                to-pink-50 rounded-3xl p-7 md:p-10
                border border-purple-100"
              >

                {/* Decorative hearts */}
                <div className="absolute top-4 right-5 text-2xl">
                  💜
                </div>

                <div className="absolute bottom-4 right-8 text-xl">
                  ✨
                </div>

                {/* Greeting */}
                <p className="text-xl font-semibold text-purple-600">
                  Hey Bestie! 👋
                </p>

                <p className="mt-6 text-gray-700 leading-8">
                  I don't always say it, but I really appreciate
                  having you in my life.
                </p>

                <p className="mt-4 text-gray-700 leading-8">
                  From random conversations to stupid jokes,
                  from serious talks to moments where we laugh
                  for absolutely no reason — all of it makes our
                  friendship special.
                </p>

                <p className="mt-4 text-gray-700 leading-8">
                  Thank you for being someone I can talk to,
                  laugh with, annoy without hesitation, and
                  still call my best friend. 😂
                </p>

                {/* Random Message */}
                <div
                  className="mt-7 p-5 bg-white rounded-2xl
                  shadow-sm border-l-4 border-purple-500"
                >
                  <p className="text-gray-600 italic leading-7">
                    "{message}"
                  </p>
                </div>

                {/* Ending */}
                <p className="mt-7 text-gray-700 leading-8">
                  Whatever happens in life, I hope we always
                  have reasons to laugh, stories to remember,
                  and random conversations that last way too long.
                  😄
                </p>

                <div className="mt-8">
                  <p className="font-bold text-purple-600 text-lg">
                    Your Forever Bestie 🤝💜
                  </p>

                  <p className="text-gray-400 text-sm mt-1">
                    — The friend who will never stop annoying you 😂
                  </p>
                </div>

              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap justify-center gap-3 mt-6">

                {/* Like */}
                <button
                  onClick={() => setLiked(!liked)}
                  className={`px-5 py-3 rounded-full
                  font-semibold transition
                  ${
                    liked
                      ? "bg-pink-100 text-pink-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {liked
                    ? "❤️ Favorite"
                    : "🤍 Save Favorite"}
                </button>

                {/* Copy */}
                <button
                  onClick={copyMessage}
                  className="px-5 py-3 rounded-full
                  bg-purple-100 text-purple-600
                  font-semibold hover:bg-purple-200 transition"
                >
                  {copied ? "✅ Copied!" : "📋 Copy Message"}
                </button>

              </div>

            </div>
          )}

        </div>

        {/* Bottom Quote */}
        <div className="mt-10">

          <p className="text-gray-500 italic text-lg">
            "Good friends are like stars — you don't always
            see them, but you know they're always there." ✨
          </p>

          <div className="flex justify-center gap-3 mt-5 text-2xl">
            <span>🤝</span>
            <span>😂</span>
            <span>💜</span>
            <span>✨</span>
            <span>📸</span>
          </div>

        </div>

      </div>
    </section>
  );
}