import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section className="features">
      <h2>Features</h2>

      <div className="feature-grid">
        <FeatureCard
          title="Fast Payments"
          description="Send and receive money instantly anywhere."
        />
        <FeatureCard
          title="Secure"
          description="Bank-grade encryption protects your data."
        />
        <FeatureCard
          title="Easy Tracking"
          description="Track all transactions in one dashboard."
        />
      </div>
    </section>
  );
}

