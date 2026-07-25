import Container from "../common/Container";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    text: "FlowPilot improved our team's productivity.",
  },

  {
    name: "Michael Lee",
    role: "CEO",
    text: "Our workflow became much faster.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-10">
      <Container>
        <h2 className="text-3xl font-bold">What customers say</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-xl border p-6">
              <p className="text-white">"{item.text}"</p>

              <h3 className="mt-4 font-semibold">{item.name}</h3>

              <p className="text-sm">{item.role}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
