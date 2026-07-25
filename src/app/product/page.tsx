import Container from "@/components/common/Container";

export const metadata = {
  title: "Product | FlowPilot AI",
  description: "Explore FlowPilot AI automation features.",
};

const products = [
  {
    title: "Workflow Automation",
    description: "Create automated workflows without writing complex code.",
  },
  {
    title: "AI Assistant",
    description: "Use AI to analyze data and improve decisions.",
  },
  {
    title: "Analytics Dashboard",
    description: "Track business performance with real-time reports.",
  },
];

export default function ProductPage() {
  return (
    <main>
      <section className="py-24">
        <Container>
          <h1 className="text-5xl font-bold">
            Powerful AI Tools For Businesses
          </h1>

          <p className="mt-6 text-lg text-white">
            Build smarter workflows with automation, analytics and artificial
            intelligence.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {products.map((item) => (
              <article key={item.title} className="rounded-xl border p-6">
                <h2 className="text-xl font-semibold">{item.title}</h2>

                <p className="mt-3 text-white">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
