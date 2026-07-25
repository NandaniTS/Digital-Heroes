import Container from "../common/Container";

const faq = [
  {
    q: "What is FlowPilot AI?",
    a: "An AI workflow automation platform.",
  },

  {
    q: "Can I integrate my tools?",
    a: "Yes, FlowPilot supports multiple integrations.",
  },
];

export default function FaQ() {
  return (
    <section className="py-10">
      <Container>
        <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>

        <div className="mt-8 space-y-5">
          {faq.map((item) => (
            <details key={item.q} className="rounded-lg border p-5">
              <summary className="cursor-pointer font-semibold">
                {item.q}
              </summary>

              <p className="mt-3 text-white">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
