import Image from 'next/image';
import Link from 'next/link';
import type { Car } from '@/lib/api';
import Price from '@/components/Price';

export default function CarCard({ car }: { car: Car }) {
  return (
    <Link
      href={`/cars/${car.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/80 shadow-soft transition hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {car.featured_image_url ? (
          <Image
            src={car.featured_image_url}
            alt={car.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-black/5 text-xs uppercase tracking-[0.3em] text-slate">
            No Image
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 py-4">
        <p className="text-xs uppercase tracking-[0.25em] text-ember">
          {car.brand} • {car.year}
        </p>
        <h3 className="text-lg font-semibold text-ink">{car.title}</h3>
        <p className="text-sm text-slate">
          {car.mileage.toLocaleString()} mi • {car.fuel_type} • {car.transmission}
        </p>
        <div className="mt-auto">
          <Price value={car.price} />
        </div>
      </div>
    </Link>
  );
}
