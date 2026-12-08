import Link from "next/link";
import Container from "../../components/Container";

const GUIDE = "/guides/10-ai-automations-for-small-business.pdf";

// Buttondown sends people here once they confirm their subscription.
export default function Thanks() {
  return (
    <Container
      title="Your free AI automations guide – CourseFinderHub"
      description="Download 10 AI Automations That Save SMBs 10+ Hours/Week."
      robots="noindex, follow"
    >
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 to-indigo-100"></div>
        <div className="relative z-10 mx-auto max-w-2xl px-4 text-center">
          <div className="mb-6 text-6xl" aria-hidden="true">
            🎉
          </div>
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            You&apos;re in! Here&apos;s your guide
          </h1>
          <p className="mb-8 text-lg text-gray-600">
            Thanks for confirming. Download{" "}
            <strong>10 AI Automations That Save SMBs 10+ Hours/Week</strong>:
            ten step-by-step automations with copy-and-paste prompt templates
            and a 4-week plan.
          </p>
          <a
            href={GUIDE}
            download
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-105 hover:from-blue-700 hover:to-indigo-700"
          >
            Download the guide (PDF)
          </a>
          <p className="mt-4 text-sm text-gray-500">
            Tip: start with automation 1. Most people save the most time on
            email.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
          Want to go further?
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/best-generative-ai-courses-for-work-2026"
            className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg"
          >
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              Best Generative AI Courses for Work
            </h3>
            <p className="text-gray-600">
              Learn to use AI tools like the ones in the guide, with courses
              compared by rating and time.
            </p>
          </Link>
          <Link
            href="/best-ai-courses-for-business-leaders-2026"
            className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg"
          >
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              Best AI Courses for Business Leaders
            </h3>
            <p className="text-gray-600">
              For owners and managers deciding where AI pays off in their
              business.
            </p>
          </Link>
        </div>
      </section>
    </Container>
  );
}
