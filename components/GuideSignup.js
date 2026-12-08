// Newsletter signup that offers the free AI automations guide. Buttondown
// redirects to /ai/check-inbox after signup and /ai/thanks after confirming.
export default function GuideSignup() {
  return (
    <aside className="mt-16 rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-700 p-8 text-white shadow-xl sm:p-10">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-200">
        Free guide
      </p>
      <h3 className="mb-3 text-2xl font-bold sm:text-3xl">
        10 AI Automations That Save SMBs 10+ Hours/Week
      </h3>
      <p className="mb-6 max-w-2xl text-blue-100">
        Step-by-step automations with copy-and-paste prompt templates. Plus a
        short email when we publish a new course guide. No spam, unsubscribe
        anytime.
      </p>
      <form
        action="https://buttondown.com/api/emails/embed-subscribe/costa"
        method="post"
        className="flex max-w-xl flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="guide-email" className="sr-only">
          Email address
        </label>
        <input
          id="guide-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="w-full flex-1 rounded-full border-0 px-5 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <input type="hidden" name="embed" value="1" />
        <button
          type="submit"
          className="rounded-full bg-white px-6 py-3 font-semibold text-blue-700 shadow transition hover:bg-blue-50"
        >
          Send me the guide
        </button>
      </form>
    </aside>
  );
}
