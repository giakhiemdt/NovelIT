interface FeatureCardProps {
  label: string;
  value: string;
  description: string;
}

export function FeatureCard({ label, value, description }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <span>{label}</span>
      <h2>{value}</h2>
      <p>{description}</p>
    </article>
  );
}
