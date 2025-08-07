import { useState, useMemo , useEffect} from 'react';
import { useHistory, useDeleteHistory } from '../hooks/useApi';

interface Props {
  onSelectHistory: (query: string, results: any[]) => void;
}

export default function HistorySidebar({ onSelectHistory }: Props) {
  const { data: history } = useHistory();
  const { mutate: deleteItem } = useDeleteHistory();
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
  if (filter === '' && history && history.length > 0) {
    setActiveIdx(0);
  }
}, [history, filter]);

  const filtered = useMemo(() => {
    return (history || []).filter((item) =>
      item.query.toLowerCase().includes(filter.toLowerCase())
    );
  }, [history, filter]);

  const pageSize = 10;
  const pageCount = Math.ceil(filtered.length / pageSize);
  const currentPage = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="w-72 p-4 h-full overflow-auto">
      <input
        className="w-full mb-4 p-2 border rounded border-gray-300"
        placeholder="Filter history..."
        value={filter}
        onChange={(e) => {
          setPage(1);
          setFilter(e.target.value);
        }}
      />
      <ul className="space-y-2">
        {currentPage.map((item, idx) => {
          const globalIdx = (page - 1) * pageSize + idx;
          const isActive = activeIdx === globalIdx; 
          return (
            <li
              key={idx}
              className={`flex justify-between items-center p-2 rounded shadow transition ${isActive ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-white'}`}
            >
              <button
                onClick={() => {
                  setActiveIdx(globalIdx);
                  onSelectHistory(item.query, item.results);
                }}
                className={`text-left text-sm font-medium truncate cursor-pointer transition duration-300 ${isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-600'}`}
              >
                {item.query}
              </button>
              <button
                onClick={() => deleteItem(globalIdx)}
                className="text-gray-400 hover:text-red-500 transition duration-300"
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>

      {pageCount > 1 && (
        <div className="mt-4 flex justify-center gap-2 text-sm">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="disabled:text-gray-400 hover:text-blue-600 transition duration-300 cursor-pointer"
          >
            ‹ Prev
          </button>
          <span className='flex-1 text-center'>Page {page} / {pageCount}</span>
          <button
            disabled={page === pageCount}
            onClick={() => setPage((p) => p + 1)}
            className="disabled:text-gray-400 hover:text-blue-600 transition duration-300 cursor-pointer"
          >
            Next ›
          </button>
        </div>
      )}
      <div className="mt-6 text-sm text-gray-600 text-center">
        Total items: {filtered.length}
      </div>
    </div>
  );
}
