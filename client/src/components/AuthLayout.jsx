import AuthTabs from "./AuthTabs";

function AuthLayout({ eyebrow, title, description, children, sideTitle, sidePoints }) {
  return (
    <section className="grid min-h-[calc(100vh-160px)] gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex items-center">
        <div className="w-full rounded-2xl border border-stone-200 bg-white p-8 shadow-sm sm:p-10">
          <AuthTabs />
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold text-stone-900 sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-stone-600">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>

      <aside className="overflow-hidden rounded-2xl bg-stone-900 text-white shadow-sm">
        <div className="flex h-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,_rgba(52,211,153,0.35),_transparent_35%),linear-gradient(180deg,_rgba(17,24,39,0.92),_rgba(12,74,59,0.96))] p-8 sm:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">Response Overview</p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight">{sideTitle}</h2>
            <p className="mt-4 text-sm leading-6 text-stone-200">
              One calm, shared place for venue teams to report incidents, assign attention, and keep emergency communication from fragmenting.
            </p>
          </div>

          <div className="grid gap-4">
            {sidePoints.map((point) => (
              <div key={point.title} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm font-semibold text-white">{point.title}</p>
                <p className="mt-1 text-sm leading-6 text-stone-200">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}

export default AuthLayout;
