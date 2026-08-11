import React, { useState } from "react";

const promises = [
  "When I meet you, your gift is officially waiting for you. 🎁",
  "One proper bestie meet-up = one special gift from me. 💜",
  "I promise the gift will come with a lot of laughter and memories. 😂",
  "No matter how long it takes, your promised gift is reserved. 🎁✨",
  "When we finally meet, first thing: smile, then gift! 😄🎁",
];

export default function Surprise() {
  const [show, setShow] = useState(false);
  const [promise, setPromise] = useState(promises[0]);
  const [giftOpened, setGiftOpened] = useState(false);

  const getRandomPromise = () => {
    const randomIndex = Math.floor(
      Math.random() * promises.length
    );

    setPromise(promises[randomIndex]);
  };

  const openSurprise = () => {
    setShow(true);
  };

  const closeSurprise = () => {
    setShow(false);
    setGiftOpened(false);
  };

  return (
    <section
      id="surprise"
      className="py-24 px-6 bg-gradient-to-br
      from-purple-100 via-pink-50 to-white"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}

        <div className="text-6xl animate-bounce">
          🎁
        </div>

        <p className="text-purple-500 font-semibold text-lg mt-5">
          Okay... one last thing 👀
        </p>

        <h2
          className="text-4xl md:text-5xl font-extrabold
          text-gray-800 mt-2"
        >
          One Last Surprise 🎁
        </h2>

        <p className="text-gray-500 text-lg mt-4">
          There is something I want to tell you...
        </p>

        {/* Open Button */}

        {!show && (
          <button
            onClick={openSurprise}
            className="mt-10 px-9 py-4 rounded-full
            bg-gradient-to-r from-purple-600 to-pink-600
            text-white font-bold text-lg
            shadow-xl hover:scale-105
            hover:shadow-2xl transition-all duration-300"
          >
            Open Your Surprise 💝
          </button>
        )}

        {/* ================= SURPRISE ================= */}

        {show && (
          <div
            className="mt-10 bg-white rounded-3xl
            shadow-2xl p-7 md:p-10
            border border-purple-100"
          >

            {/* Hearts */}

            <div className="flex justify-center gap-3 text-3xl">
              <span>💜</span>
              <span>✨</span>
              <span>💜</span>
            </div>

            {/* Main Message */}

            <h3
              className="text-3xl md:text-4xl
              font-extrabold text-purple-600 mt-5"
            >
              I Love You as a Friend,
              <br />
              Anuradha 🥰
            </h3>

            <p
              className="mt-6 text-gray-600
              text-lg leading-8 max-w-2xl mx-auto"
            >
              Not every special person needs a romantic
              story. Some people simply become an important
              part of your life because their friendship
              makes everything a little better.
            </p>

            <p
              className="mt-4 text-gray-600
              text-lg leading-8 max-w-2xl mx-auto"
            >
              And you're definitely one of those people.
              Thank you for all the laughs, conversations,
              memories and random moments. 💜
            </p>

            {/* ================= GIFT ================= */}

            <div
              className="mt-10 p-7 rounded-3xl
              bg-gradient-to-br from-purple-50
              to-pink-50 border border-purple-100"
            >

              <div
                className={`text-7xl transition-all duration-500
                ${giftOpened ? "scale-110" : ""}`}
              >
                {giftOpened ? "🎉🎁💜" : "🎁"}
              </div>

              <h4
                className="text-2xl font-bold
                text-gray-800 mt-4"
              >
                I Have A Gift For You 🎁
              </h4>

              <p className="text-gray-500 mt-3">
                But there's one condition...
              </p>

              <p
                className="text-purple-600
                font-bold text-lg mt-3"
              >
                I have to meet you first! 😄
              </p>

              {!giftOpened ? (
                <button
                  onClick={() => setGiftOpened(true)}
                  className="mt-6 px-7 py-3
                  rounded-full bg-purple-600
                  text-white font-semibold
                  hover:bg-purple-700
                  hover:scale-105 transition"
                >
                  Reveal The Gift Promise 🎁
                </button>
              ) : (
                <div className="mt-6">

                  <div
                    className="bg-white rounded-2xl
                    p-5 shadow-md"
                  >
                    <p
                      className="text-gray-700
                      text-lg leading-7"
                    >
                      "{promise}"
                    </p>
                  </div>

                  <p
                    className="mt-5 text-pink-600
                    font-bold text-lg"
                  >
                    🎁 Gift Promise: LOCKED 🔐
                  </p>

                  <p className="text-gray-500 mt-2">
                    To be delivered personally when we meet. 🤝
                  </p>

                  <button
                    onClick={getRandomPromise}
                    className="mt-5 px-5 py-2
                    rounded-full bg-pink-100
                    text-pink-600 font-semibold
                    hover:bg-pink-200 transition"
                  >
                    Another Promise 🎲
                  </button>

                </div>
              )}

            </div>

            {/* ================= FRIENDSHIP PROMISE ================= */}

            <div
              className="mt-8 p-6 rounded-3xl
              bg-purple-600 text-white"
            >

              <div className="text-4xl">
                🤝💜
              </div>

              <h4 className="text-2xl font-bold mt-3">
                Best Friend Promise
              </h4>

              <p
                className="mt-4 leading-7
                text-white/90"
              >
                I promise that whenever we meet,
                we'll create at least one new memory
                that deserves a place on this website. 📸
              </p>

              <p
                className="mt-4 font-bold
                text-lg"
              >
                Deal? 🤝
              </p>

            </div>

            {/* ================= FINAL MESSAGE ================= */}

            <div className="mt-10">

              <p className="text-gray-500 italic text-lg">
                "Some friendships are not measured by
                how often you meet, but by how special
                every meeting feels." ✨
              </p>

              <div className="mt-6 text-3xl">
                🫶 💜 🤝 📸 🎁
              </div>

            </div>

            {/* Close */}

            <button
              onClick={closeSurprise}
              className="mt-8 px-6 py-2
              rounded-full bg-gray-100
              text-gray-600 font-semibold
              hover:bg-gray-200 transition"
            >
              Close Surprise ✕
            </button>

          </div>
        )}

      </div>
    </section>
  );
}