import CarCard from '@/components/CarCard';
import { getCars } from '@/lib/api';

export default async function HomePage() {
  const cars = await getCars();

  return (
    <div className="space-y-10">
      <section className="surface p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ember">
              Inventory
            </p>
            <h2 className="text-3xl font-semibold text-ink">
              Dealer-ready listings with SEO-first data.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate">
            This POC combines Laravel + Filament + Next.js for fast dealer workflows
            and clean search results.
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </section>
    </div>
  );
}
