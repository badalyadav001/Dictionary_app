export default function Synonyms({ synonyms }) {
  if (!synonyms || synonyms.length === 0) {
    return (
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold">Synonyms</h3>
        <p className="text-gray-500">No synonyms found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="text-lg font-semibold mb-2">Synonyms</h3>
      <ul className="flex flex-wrap gap-2">
        {synonyms.map((syn, i) => (
          <li
            key={i}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
          >
            {syn}
          </li>
        ))}
      </ul>
    </div>
  );
}
