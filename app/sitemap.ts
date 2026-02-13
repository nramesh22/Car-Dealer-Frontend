import { getCars } from '@/lib/api';
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cars = await getCars();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return [
    { url: baseUrl, lastModified: new Date() },
    ...cars.map((car) => ({
      url: `${baseUrl}/cars/${car.slug}`,
      lastModified: new Date()
    }))
  ];
}
