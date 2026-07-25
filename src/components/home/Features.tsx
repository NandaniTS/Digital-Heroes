import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const features = [
  {
    title: "AI Automation",
    description: "Automate repetitive tasks using intelligent workflows.",
  },

  {
    title: "Smart Analytics",
    description: "Track performance with real-time dashboards.",
  },

  {
    title: "Team Collaboration",
    description: "Help teams work together efficiently.",
  },
];

export default function Features() {
  return (
    <section className="bg-gray-100 py-14">
      <Container>
        <SectionHeading
          title="Everything your business needs"
          description="Powerful tools built for modern teams"
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl text-black font-semibold">{feature.title}</h3>

              <p className="mt-3 text-gray-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
