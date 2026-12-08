import Link from "next/link";
import Container from "../../components/Container";

// Buttondown sends people here after they submit the signup form on /ai.
export default function CheckInbox() {
  return (
    <Container
      title="Check your inbox – CourseFinderHub"
      description="Confirm your email to get the free AI automations guide."
      robots="noindex, follow"
    >
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mb-6 text-6xl" aria-hidden="true">
          📬
        </div>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Almost there: check your inbox
        </h1>
        <p className="mb-8 text-lg text-gray-600">
          We just sent you an email. Click the confirmation link inside and your
          free guide,{" "}
          <strong>10 AI Automations That Save SMBs 10+ Hours/Week</strong>, will
          be ready to download straight away.
        </p>
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-left text-sm text-gray-600">
          <p className="mb-2 font-semibold text-gray-800">
            Can&apos;t find the email?
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>It can take a minute or two to arrive.</li>
            <li>Check your spam, junk or promotions folder.</li>
            <li>
              Still nothing? Go back to the{" "}
              <Link href="/ai" className="text-blue-600 underline">
                signup page
              </Link>{" "}
              and check the address you typed.
            </li>
          </ul>
        </div>
      </section>
    </Container>
  );
}
