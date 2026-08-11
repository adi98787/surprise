import React, { useState } from "react";

import image1 from "../assets/photo/image1.jpeg";
import image2 from "../assets/photo/image2.jpeg";
import image3 from "../assets/photo/image3.jpeg";
import image4 from "../assets/photo/image4.jpeg";
import image5 from "../assets/photo/image5.jpeg";
import image6 from "../assets/photo/image6.jpeg";
import image7 from "../assets/photo/image7.jpeg";
import image8 from "../assets/photo/image8.jpeg";
import image9 from "../assets/photo/image9.jpeg";
import image10 from "../assets/photo/image10.jpeg";

const memories = [
  {
    title: "That Smile 😊",
    date: "A beautiful moment",
    image: image1,
    story:
      "There is something about this smile that instantly makes everything feel better. Some smiles don't need a reason — they simply make the moment special.",
  },
  {
    title: "Best Vibes ✨",
    date: "A moment full of positive energy",
    image: image2,
    story:
      "This picture perfectly captures your vibe. You somehow manage to make even an ordinary moment feel memorable.",
  },
  {
    title: "Just Being You 💜",
    date: "Simply you",
    image: image3,
    story:
      "No special pose, no perfect setup — just you being yourself. And honestly, those are some of the best pictures.",
  },
  {
    title: "Beautiful Moment 📸",
    date: "One to remember",
    image: image4,
    story:
      "Some photographs become special because of the memories attached to them. This is definitely one of those pictures.",
  },
  {
    title: "Good Times 😎",
    date: "Good mood, good memories",
    image: image5,
    story:
      "Looking at this photo is basically a reminder that life is better when you have someone who can make you laugh for absolutely no reason.",
  },
  {
    title: "Bestie Energy 🫶",
    date: "Pure friendship vibes",
    image: image6,
    story:
      "This photo has that perfect best-friend energy — random, fun, and impossible not to smile at.",
  },
  {
    title: "Another Favorite ❤️",
    date: "Definitely one of my favorites",
    image: image7,
    story:
      "Some pictures just stand out from the rest. This one has officially earned its place in the favorites collection.",
  },
  {
    title: "Simply Amazing 🌸",
    date: "A lovely moment",
    image: image8,
    story:
      "Sometimes a simple photo can say more than a thousand words. This is one of those moments.",
  },
  {
    title: "Core Memory ✨",
    date: "A moment worth keeping",
    image: image9,
    story:
      "Years from now, pictures like this will bring back the little moments that made our friendship so memorable.",
  },
  {
    title: "My Favorite Bestie 💫",
    date: "The final favorite",
    image: image10,
    story:
      "And obviously, we had to save this one too. Ten photos could never capture all the memories, but they can definitely remind us of them.",
  },
];

export default function Memories() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [liked, setLiked] = useState([]);

  const openPhoto = (memory, index) => {
    setSelectedPhoto({
      ...memory,
      index,
    });
  };

  const closePhoto = () => {
    setSelectedPhoto(null);
  };

  const nextPhoto = () => {
    const nextIndex =
      (selectedPhoto.index + 1) % memories.length;

    openPhoto(memories[nextIndex], nextIndex);
  };

  const previousPhoto = () => {
    const previousIndex =
      (selectedPhoto.index - 1 + memories.length) %
      memories.length;

    openPhoto(memories[previousIndex], previousIndex);
  };

  const toggleLike = (index) => {
    setLiked((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <>
      <section
        id="memories"
        className="py-20 px-6 bg-gradient-to-b from-white via-purple-50 to-pink-50"
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center">
            <p className="text-purple-500 font-semibold text-lg">
              A little collection of memories ✨
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
              I Like All Your Instagram Photos 📸
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Honestly, choosing only a few photos was impossible.
              So here are some of my favorite pictures of you. 💜
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">

            {memories.map((memory, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden
                shadow-lg hover:shadow-2xl
                transition-all duration-300"
              >

                {/* Image */}
                <div
                  onClick={() => openPhoto(memory, index)}
                  className="relative cursor-pointer overflow-hidden
                  bg-gray-100"
                >
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="w-full h-auto max-h-[500px]
                    object-contain mx-auto
                    group-hover:scale-105
                    transition-transform duration-500"
                  />

                  {/* Dark hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/0
                    group-hover:bg-black/30
                    transition duration-300"
                  />

                  {/* View button */}
                  <div
                    className="absolute inset-0 flex items-center
                    justify-center opacity-0
                    group-hover:opacity-100 transition"
                  >
                    <span
                      className="bg-white/95 text-purple-600
                      px-6 py-3 rounded-full font-bold shadow-xl"
                    >
                      View Memory ✨
                    </span>
                  </div>

                  {/* Number */}
                  <div
                    className="absolute top-4 left-4
                    bg-white/90 backdrop-blur-sm
                    rounded-full px-4 py-2
                    text-sm font-bold text-purple-600 shadow"
                  >
                    #{index + 1}
                  </div>

                  {/* Like button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(index);
                    }}
                    className="absolute top-4 right-4
                    w-11 h-11 rounded-full
                    bg-white/90 shadow-lg
                    flex items-center justify-center
                    text-xl hover:scale-110 transition"
                  >
                    {liked.includes(index) ? "❤️" : "🤍"}
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-5">

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-purple-600">
                      {memory.title}
                    </h3>

                    <span className="text-xs bg-purple-100
                    text-purple-600 px-3 py-1 rounded-full">
                      #{index + 1}
                    </span>
                  </div>

                  <p className="text-gray-500 mt-2">
                    {memory.date}
                  </p>

                  <button
                    onClick={() => openPhoto(memory, index)}
                    className="mt-4 text-purple-600
                    font-semibold hover:text-purple-800
                    transition"
                  >
                    Read the story →
                  </button>

                </div>
              </div>
            ))}

          </div>

          {/* Bottom */}
          <div className="text-center mt-16">
            <p className="text-lg text-gray-600">
              10 photos, countless memories,
            </p>

            <p className="text-purple-600 font-bold text-xl mt-2">
              one amazing best friend. 💜
            </p>

            <p className="text-gray-400 mt-3">
              Keep smiling, Bestie! 🫶✨
            </p>
          </div>

        </div>
      </section>

      {/* ================= PHOTO MODAL ================= */}

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[999] bg-black/90
          backdrop-blur-md flex items-center
          justify-center p-4"
          onClick={closePhoto}
        >

          {/* Close */}
          <button
            onClick={closePhoto}
            className="absolute top-5 right-6
            w-12 h-12 rounded-full
            bg-white/10 text-white
            text-3xl hover:bg-white/20
            transition z-50"
          >
            ×
          </button>

          {/* Previous */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              previousPhoto();
            }}
            className="absolute left-3 md:left-10
            w-12 h-12 rounded-full
            bg-white/10 text-white
            text-4xl hover:bg-purple-600
            transition z-50"
          >
            ‹
          </button>

          {/* Main Modal */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl
            max-h-[95vh] overflow-y-auto
            bg-white rounded-3xl
            shadow-2xl p-4 md:p-6"
          >

            {/* Image */}
            <div className="bg-gray-100 rounded-2xl
            overflow-hidden flex justify-center">

              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="max-w-full max-h-[60vh]
                object-contain"
              />

            </div>

            {/* Photo Info */}
            <div className="mt-6 text-center">

              {/* Photo Counter */}
              <p className="text-sm text-purple-500 font-semibold">
                PHOTO {selectedPhoto.index + 1} OF {memories.length}
              </p>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl
              font-bold text-gray-800 mt-2">
                {selectedPhoto.title}
              </h2>

              {/* Date */}
              <p className="text-purple-500 font-medium mt-2">
                ✨ {selectedPhoto.date}
              </p>

              {/* Story */}
              <div className="max-w-2xl mx-auto
              mt-5 bg-purple-50 rounded-2xl p-5">

                <p className="text-gray-600 leading-relaxed">
                  {selectedPhoto.story}
                </p>

              </div>

              {/* Like */}
              <button
                onClick={() =>
                  toggleLike(selectedPhoto.index)
                }
                className="mt-5 px-6 py-3
                rounded-full bg-pink-50
                text-pink-600 font-semibold
                hover:bg-pink-100 transition"
              >
                {liked.includes(selectedPhoto.index)
                  ? "❤️ You liked this memory"
                  : "🤍 Add to favorites"}
              </button>

            </div>

            {/* Navigation */}
            <div className="flex justify-between
            items-center mt-7">

              <button
                onClick={previousPhoto}
                className="px-5 py-3 rounded-full
                bg-purple-100 text-purple-600
                font-semibold hover:bg-purple-200
                transition"
              >
                ← Previous
              </button>

              <span className="text-gray-400 text-sm">
                {selectedPhoto.index + 1} / {memories.length}
              </span>

              <button
                onClick={nextPhoto}
                className="px-5 py-3 rounded-full
                bg-purple-600 text-white
                font-semibold hover:bg-purple-700
                transition"
              >
                Next →
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}