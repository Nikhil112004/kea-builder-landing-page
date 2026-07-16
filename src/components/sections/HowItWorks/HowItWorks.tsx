import SectionHeading from "@/components/sections/SectionHeading";
import { steps } from "@/constants/howItWorks";

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          badge="How It Works"
          title="Launch Your Website in 3 Simple Steps"
          description="From signup to publishing, everything is designed to be simple, fast and intuitive."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.step}
                className="group relative rounded-3xl border border-slate-200 bg-slate-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:border-indigo-300 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100/40"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon size={30} />
                </div>

               <span className="absolute right-8 top-8 select-none text-6xl font-black text-slate-100">
                  {step.step}
                </span>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;