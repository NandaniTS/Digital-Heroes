import Link from "next/link";
import Container from "@/components/common/Container";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-100">
      <Container>
        <div className="py-12 grid gap-8 md:grid-cols-5">
          {/* Company */}

          <div className="col-span-3">
            <h2 className="font-bold text-xl text-black">Cloud Sync</h2>

            <p className="mt-2 text-gray-600">
              AI-powered workflow automation platform for modern businesses.
            </p>
          </div>

          {/* Links */}

          <div>
            <h3 className="font-semibold text-black">Company</h3>

            <ul className="mt-3 space-y-2 text-gray-600">
              <li>
                <Link href="/product">Product</Link>
              </li>

              <li>
                <Link href="/pricing">Pricing</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Legal */}

          <div>
            <h3 className="font-semibold text-black">Resources</h3>

            <ul className="mt-3 space-y-2 text-gray-600">
              <li>
                <Link href="#">Privacy Policy</Link>
              </li>

              <li>
                <Link href="#">Terms</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t py-6 text-sm text-white">
          <p>© {new Date().getFullYear()} FlowPilot AI. All rights reserved.</p>

          <p className="mt-2">
            Built for{" "}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Digital Heroes Training Task
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
