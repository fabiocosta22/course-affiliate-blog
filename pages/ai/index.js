import Head from "next/head";

export default function AiLeadMagnet() {
  return (
    <>
      <Head>
        <title>10 AI Automations That Save SMBs 10+ Hours/Week</title>
        <meta
          property="og:title"
          content="10 AI Automations That Save SMBs 10+ Hours/Week"
        />
        <meta
          property="og:description"
          content="Free guide showing 10 AI automations for small businesses — save 10+ hours/week with step-by-step templates."
        />
        <meta
          property="og:image"
          content="https://www.coursefinderhub.com/og-ai-guide.png"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="10 AI Automations That Save SMBs 10+ Hours/Week"
        />
        <meta property="og:url" content="https://www.coursefinderhub.com/ai" />
        <link rel="canonical" href="https://www.coursefinderhub.com/ai" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="description"
          content="Free guide: 10 simple AI automations that help small businesses save time, cut costs, and work smarter."
        />
      </Head>

      <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 px-4 py-16 text-white">
        <div className="max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            10 AI Automations That Save SMBs 10+ Hours/Week
          </h1>
          <p className="mb-10 text-lg text-blue-100">
            Discover how small businesses are using AI tools to save time,
            reduce repetitive work, and focus on what matters. Get practical
            examples, step-by-step guides, and ready-to-use prompt templates —
            all in one free guide you can download as soon as you confirm your
            email.
          </p>

          <div className="mx-auto max-w-lg rounded-xl bg-white p-6 text-black shadow-xl">
            <h2 className="mb-4 text-center text-xl font-semibold">
              Get Your Free Guide
            </h2>

            {/* A plain form, not Buttondown's iframe: after submitting, the
                whole page follows Buttondown's redirects to /ai/check-inbox
                and, once confirmed, /ai/thanks with the download. */}
            <form
              action="https://buttondown.com/api/emails/embed-subscribe/costa"
              method="post"
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="bd-email" className="sr-only">
                Email address
              </label>
              <input
                id="bd-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className="w-full flex-1 rounded-full border border-gray-300 px-5 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <input type="hidden" name="embed" value="1" />{" "}
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow transition hover:from-blue-700 hover:to-indigo-700"
              >
                Send me the guide
              </button>
            </form>

            <p className="mt-2 text-center text-xs text-gray-500">
              No spam. Unsubscribe anytime.
            </p>
          </div>

          <div className="mt-16 text-left">
            <h3 className="mb-4 text-2xl font-semibold">
              What You’ll Learn Inside:
            </h3>
            <ul className="space-y-3 text-blue-100">
              <li>✅ Sort your inbox and draft replies automatically</li>
              <li>✅ Enrich leads without manual data entry</li>
              <li>✅ Turn blog posts into short promo videos</li>
              <li>✅ Get meeting notes and action items automatically</li>
              <li>✅ Build a weekly performance digest</li>
              <li>✅ Answer common customer questions</li>
              <li>✅ Pull data out of invoices and receipts</li>
              <li>✅ Repurpose and schedule social media posts</li>
              <li>✅ Monitor reviews and draft responses</li>
              <li>✅ Write proposals and quotes in minutes</li>
              <li>✅ Plus a 4-week plan and copy-and-paste prompt templates</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
