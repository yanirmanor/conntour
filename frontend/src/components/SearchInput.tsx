import { useState } from 'react';

interface Props {
  onSearch: (query: string) => void;
}

export default function SearchInput({ onSearch }: Props) {
  const [text, setText] = useState('');

  const handleSearch = () => {
    onSearch(text);
    setText('');
  };

  return (
    <div className="flex gap-2 mb-4 rounded-lg shadow-md border-gray-100">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSearch();
        }}
        className="w-full flex-grow p-4 bg-transparent focus:outline-none text-gray-700"
        placeholder="Search NASA data..."
      />
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 transition duration-300 rounded-tr-lg rounded-br-lg"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}
