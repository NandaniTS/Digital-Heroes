export default function ContactForm() {
  return (
    <form className="max-w-xl space-y-5">
      <div>
        <label htmlFor="name">Name</label>

        <input
          id="name"
          name="name"
          className="mt-2 w-full rounded border p-3"
        />
      </div>

      <div>
        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          name="email"
          className="mt-2 w-full rounded border p-3"
        />
      </div>

      <div>
        <label htmlFor="message">Message</label>

        <textarea
          id="message"
          name="message"
          className="mt-2 w-full rounded border p-3"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-black px-6 py-3 text-white"
      >
        Send Message
      </button>
    </form>
  );
}
