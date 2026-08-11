import React, { useRef, useState } from "react";

export default function Song() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleSong = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    // setPlaying(!playing);
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-r from-purple-100 to-pink-100">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800">Our Song 🎵</h2>
        <p className="text-gray-600 mt-3">
          One song, a thousand memories.
        </p>

        <audio ref={audioRef} src="/song.mp3" />

        <button
          onClick={toggleSong}
          className="mt-7 px-8 py-3 rounded-full bg-purple-600 text-white
          font-semibold hover:bg-purple-700 transition"
        >
          {playing ? "Pause Song ⏸️" : "Play Our Song ▶️"}
        </button>
      </div>
    </section>
  );
}
