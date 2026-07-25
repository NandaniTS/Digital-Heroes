import Container from "../common/Container";
import Button from "../common/Button";

export default function CTA() {
  return (
    <section className="py-10">
      <Container>
        <div className="rounded-xl bg-black p-10 text-white">
          <h2 className="text-3xl font-bold">
            Ready to transform your workflow?
          </h2>

          <p className="mt-2 text-gray-400">Start building smarter processes today.</p>

          <div className="mt-4">
            <Button href="/contact">Contact Sales</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
