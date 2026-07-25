import Container from "@/components/common/Container";
import PricingCard from "@/components/pricing/PricingCard";

export const metadata = {
  title: "Pricing | FlowPilot AI",
  description: "Choose the best FlowPilot AI plan.",
};

const plans = [
  {
    name: "Starter",
    price: "$19/month",
    features: ["5 workflows", "Basic analytics", "Email support"],
  },

  {
    name: "Growth",
    price: "$59/month",
    features: ["Unlimited workflows", "Advanced analytics", "Priority support"],
  },

  {
    name: "Enterprise",
    price: "Custom",
    features: ["Dedicated support", "Security controls", "Custom integrations"],
  },
];

export default function PricingPage() {
  return (
    <main>
      <section className="py-24">
        <Container>
          <h1 className="text-center text-5xl font-bold">Simple Pricing</h1>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
