import type { SearchHistoryItem, SearchResult } from '@conntour/shared';


export let searchHistory: SearchHistoryItem[] = [
  { query: "images of Mars rovers", results: [], timestamp: Date.now() },
  { query: "solar flares", results: [], timestamp: Date.now() },
  { query: "Jupiter's Great Red Spot", results: [], timestamp: Date.now() },
  { query: "Saturn's rings close-up", results: [], timestamp: Date.now() },
  { query: "nebulae in infrared", results: [], timestamp: Date.now() },
  { query: "lunar eclipse photos", results: [], timestamp: Date.now() },
  { query: "comet sightings", results: [], timestamp: Date.now() },
  { query: "Milky Way center", results: [], timestamp: Date.now() },
  { query: "Venus surface images", results: [], timestamp: Date.now() },
  { query: "Earth from space", results: [], timestamp: Date.now() },
  { query: "exoplanet discoveries", results: [], timestamp: Date.now() },
  { query: "galaxy collisions", results: [], timestamp: Date.now() },
  { query: "aurora borealis from ISS", results: [], timestamp: Date.now() }
];

export function addToHistory(query: string, results: SearchResult[]) {
   const exists = searchHistory.some(
    item => item.query.toLowerCase() === query.toLowerCase()
  );

  if (!exists) {
    searchHistory.unshift({ query, results, timestamp: Date.now() });
  }
}

export function deleteHistory(idx: number) {
  searchHistory.splice(idx, 1);
}
