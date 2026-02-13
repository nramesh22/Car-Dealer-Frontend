export default function Price({ value }: { value: number }) {
  return (
    <span className="text-lg font-semibold text-ink">
      {new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(value)}
    </span>
  );
}
