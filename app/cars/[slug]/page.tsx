import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCarBySlug } from '@/lib/api';
import Price from '@/components/Price';

function getEmbedUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }
    if (parsed.hostname.includes('youtube')) {
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : url;
    }
    if (parsed.hostname.includes('vimeo')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : url;
    }
  } catch {
    return url;
  }

  return url;
}

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const car = await getCarBySlug(params.slug);
  if (!car) {
    return {};
  }

  const title = car.meta_title || car.title;
  const description = car.meta_description || car.description.slice(0, 140);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: car.featured_image_url ? [car.featured_image_url] : []
    }
  };
}

export default async function CarDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const car = await getCarBySlug(params.slug);
  if (!car) {
    notFound();
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: car.title,
    brand: {
      '@type': 'Brand',
      name: car.brand
    },
    model: car.model,
    vehicleModelDate: String(car.year),
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: car.mileage,
      unitCode: 'SMI'
    },
    fuelType: car.fuel_type,
    vehicleTransmission: car.transmission,
    description: car.description,
    image: [car.featured_image_url, ...car.media.map((m) => m.url)].filter(Boolean),
    offers: {
      '@type': 'Offer',
      price: car.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    }
  };

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-black/5">
            {car.featured_image_url ? (
              <Image
                src={car.featured_image_url}
                alt={car.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.3em] text-slate">
                No Image
              </div>
            )}
          </div>

          {car.media.length > 0 && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {car.media.map((media, index) => (
                <div
                  key={`${media.url}-${index}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/5"
                >
                  <Image src={media.url} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="surface h-fit space-y-4 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-ember">
            {car.brand} • {car.year}
          </p>
          <h2 className="text-2xl font-semibold text-ink">{car.title}</h2>
          <Price value={car.price} />
          <div className="space-y-1 text-sm text-slate">
            <p>Mileage: {car.mileage.toLocaleString()} mi</p>
            <p>Fuel: {car.fuel_type}</p>
            <p>Transmission: {car.transmission}</p>
          </div>
          <div className="border-t border-black/10 pt-4 text-sm text-ink">
            {car.description}
          </div>
        </aside>
      </section>

      {car.video_url && (
        <section className="surface p-6">
          <h3 className="mb-4 text-lg font-semibold">Walkthrough</h3>
          {car.video_url.includes('youtube') || car.video_url.includes('vimeo') ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <iframe
                src={getEmbedUrl(car.video_url)}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Vehicle video"
              />
            </div>
          ) : (
            <video controls className="w-full rounded-2xl">
              <source src={car.video_url} />
            </video>
          )}
        </section>
      )}
    </div>
  );
}
