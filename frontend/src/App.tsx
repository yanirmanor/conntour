import { useState } from 'react';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import SearchInput from './components/SearchInput';
import HistorySidebar from './components/HistorySidebar';
import ImageGallery from './components/ImageGallery';
import { useSearch } from './hooks/useApi';
import type { SearchResult } from '@conntour/shared';


export default function App() {
  const [query, setQuery] = useState('');
  const [manualResults, setManualResults] = useState<SearchResult[] | null>(null);
  const [historyLoading, setHistoryLoading] = useState(false);
  const { data, isLoading } = useSearch(query);
  const queryClient = useQueryClient();

  // Refetch history only after search data is received
  useEffect(() => {
    if (query && data) {
      queryClient.invalidateQueries({ queryKey: ['history'] });
      queryClient.refetchQueries({ queryKey: ['history'] });
    }
  }, [data, query, queryClient]);

  const displayResults = manualResults ?? data ?? [];

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Top Search Bar */}
      <div className="p-4">
        <SearchInput onSearch={(q: string) => {
          setManualResults(null); // reset manual override
          setQuery(q);
        }} />
      </div>

      {/* Content Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <HistorySidebar
          onSelectHistory={(q: string, results: SearchResult[]) => {
            if (results && results.length > 0) {
              setHistoryLoading(true);
              setTimeout(() => {
                setManualResults(results);
                setHistoryLoading(false);
              }, 500);
            } else {
              setManualResults(null);
              setQuery(q);
            }
          }}
        />

        {/* Main Results */}
        <main className="flex-1 overflow-y-auto">
          {(isLoading || historyLoading) ? (
            <p className="p-4">Loading...</p>
          ) : displayResults.length === 0 ? (
            <p className="p-4 text-gray-500">No results found.</p>
          ) : (
            <ImageGallery results={displayResults} />
          )}
        </main>
      </div>
    </div>
  );
}
