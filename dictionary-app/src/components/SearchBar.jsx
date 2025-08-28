import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [word, setWord] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (word.trim()) {
      onSearch(word.trim());
      setWord("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 bg-white p-2 rounded-lg shadow"
    >
      <input
        type="text"
        placeholder="Enter a word..."
        value={word}
        onChange={(e) => setWord(e.target.value)}
        className="flex-grow p-2 rounded-lg border focus:outline-none"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
      >
        Search
      </button>
    </form>
  );
}
