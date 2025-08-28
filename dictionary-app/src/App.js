import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WordResult from "./components/WordResult";
import Synonyms from "./components/Synonyms";

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const fetchWord = async (word) => {
    try {
      setError("");
      setResult(null);
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
      if (!res.ok) throw new Error("Word not found");
      const data = await res.json();
      setResult(data[0]);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        📖 Dictionary App
      </h1>
      <SearchBar onSearch={fetchWord} />
      {error && (
        <p className="text-red-500 mt-4 text-center font-medium">{error}</p>
      )}
      {result && (
        <div className="mt-6 space-y-6">
          <WordResult data={result} />
          <Synonyms synonyms={result.meanings[0]?.synonyms} />
        </div>
      )}
    </div>
  );
}

export default App;
