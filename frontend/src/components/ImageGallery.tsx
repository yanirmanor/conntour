import ImageCard from './ImageCard';
import type { SearchResult } from '@conntour/shared';


export default function ImageGallery({ results }: { results: SearchResult[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {results.map((img) => (
        <ImageCard key={img.nasa_id} image={img} />
      ))}
    </div>
  );
}
