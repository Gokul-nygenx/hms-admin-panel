interface AdminPagePlaceholderProps {
  title: string;
  description: string;
  routeSlug: string;
}

export function AdminPagePlaceholder({
  title,
  description,
  routeSlug,
}: AdminPagePlaceholderProps) {
  return (
    <section className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
        /{routeSlug}
      </span>
      <h2 className="mt-3 text-2xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </section>
  );
}
