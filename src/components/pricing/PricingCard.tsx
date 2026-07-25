interface PricingCardProps {
  name: string;
  price: string;
  features: string[];
}

export default function PricingCard({
  name,
  price,
  features,
}: PricingCardProps) {
  return (
    <article className="rounded-xl border p-8">
      <h3 className="text-2xl font-bold">{name}</h3>

      <p className="mt-4 text-3xl font-bold">{price}</p>

      <ul className="mt-6 space-y-3">
        {features.map((feature) => (
          <li key={feature}>✓ {feature}</li>
        ))}
      </ul>

      <button className="mt-8 rounded-lg bg-black px-5 py-3 text-white">
        Choose Plan
      </button>
    </article>
  );
}
