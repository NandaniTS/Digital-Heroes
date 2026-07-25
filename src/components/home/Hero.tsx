import Container from "../common/Container";
import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="py-24">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold tracking-tight">
            Automate Business Operations With AI
          </h1>

          <p className="mt-2 text-lg text-gray-400">
            FlowPilot AI helps companies automate workflows, manage projects and
            increase productivity.
          </p>

          <div className="mt-8 flex gap-4">
            <Button href="/contact">Get Started</Button>

            <Button href="/product">Explore Product</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
