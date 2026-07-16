import SectionHeading from "@/components/sections/SectionHeading";
import { features } from "@/constants/features";

const Features = () => {
  return (
    <section
      id="features"
      className="bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <SectionHeading
          badge="Features"
          title="Everything You Need in One Platform"
          description="KEA Builder combines website creation, CRM, funnels, online courses and analytics into one modern platform."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
              data-aos="fade-up"
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-100/40"
              >
               <div className="mb-6 inline-flex rounded-2xl bg-indigo-100 p-4 text-indigo-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-indigo-600">
                  {feature.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;