export default function WordResult({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{data.word}</h2>
      <p className="italic text-gray-500">
        {data.phonetics[0]?.text || ""}
      </p>

      {data.meanings.map((meaning, i) => (
        <div key={i} className="mt-4">
          <h3 className="text-lg font-semibold text-blue-600">
            {meaning.partOfSpeech}
          </h3>
          {meaning.definitions.map((def, j) => (
            <div key={j} className="mt-1">
              <p>👉 {def.definition}</p>
              {def.example && (
                <p className="text-gray-500 italic">Example: {def.example}</p>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
