const companies = [
  "Google",
  "Microsoft",
  "Adobe",
  "Shopify",
  "HubSpot",
  "Notion",
];

const TrustedBy = () => {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
          Trusted by growing businesses worldwide
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {companies.map((company) => (
            <div
              key={company}
              className="flex h-16 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 font-semibold text-slate-500 transition-all duration-300 hover:border-indigo-200 hover:bg-white hover:text-indigo-600"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;