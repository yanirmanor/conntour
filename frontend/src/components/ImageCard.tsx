import type { SearchResult } from '@conntour/shared';

export default function ImageCard({ image }: { image: SearchResult }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden p-4 hover:shadow-md transition-shadow duration-200">
      <img src={image.thumbnail_url} alt={image.title} className="w-full h-48 object-cover" />
      <h3 className="font-bold mt-2 truncate">{image.title}</h3>
      <p className="text-sm line-clamp-3">{image.description}</p>
      <p className="text-xs text-gray-500">Score: {image.score.toFixed(2)}</p>
    </div>
  );
}
