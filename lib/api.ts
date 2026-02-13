export type CarMedia = {
  type: 'image' | 'video';
  url: string;
};

export type Car = {
  id: number;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  description: string;
  status: 'draft' | 'published';
  slug: string;
  meta_title?: string | null;
  meta_description?: string | null;
  featured_image_url?: string | null;
  media: CarMedia[];
  video_url?: string | null;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000/api';

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getCars(): Promise<Car[]> {
  const response = await fetchJson<{ data: Car[] }>(`${API_BASE}/cars`);
  return response.data;
}

export async function getCarBySlug(slug: string): Promise<Car | null> {
  try {
    const response = await fetchJson<{ data: Car }>(`${API_BASE}/cars/${slug}`);
    return response.data;
  } catch {
    return null;
  }
}
