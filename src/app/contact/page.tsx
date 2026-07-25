import Container from "@/components/common/Container";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact | Cloud Sync",
  description: "Contact Cloud Sync team.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="py-24">
        <Container>
          <h1 className="text-5xl font-bold">Contact Us</h1>

          <p className="mt-4 text-white">
            Have questions? Our team will help you.
          </p>

          <ContactForm/>
        </Container>
      </section>
    </main>
  );
}
