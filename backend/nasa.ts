import type { NasaImage } from '@conntour/shared';


const BASE = 'https://images-api.nasa.gov/search';

interface NasaApiResponse { collection: { items: any[] } }

export async function fetchNasaImages(query: string): Promise<NasaImage[]> {
  const url = `${BASE}?q=${encodeURIComponent(query)}&media_type=image`;
  const res = await fetch(url);
  const data: NasaApiResponse = await res.json();
  return data.collection.items.map((item) => {
    const data0 = item.data[0];
    const linkImg = (item.links || []).find((l: any) => l.rel === 'preview' || l.render === 'image');
    const imageUrl = linkImg ? linkImg.href : '';
    const thumbUrl = imageUrl;
    return {
      nasa_id: data0.nasa_id,
      title: data0.title,
      description: data0.description || '',
      date_created: data0.date_created,
      keywords: data0.keywords || [],
      image_url: imageUrl,
      thumbnail_url: thumbUrl,
    };
  });
}
