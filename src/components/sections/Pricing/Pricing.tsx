import Button from "@/components/common/Button";
import SectionHeading from "@/components/sections/SectionHeading";
import { pricingPlans, Check } from "@/constants/pricing";

const Pricing = () => {
  return (
    <section id="pricing" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          badge="Pricing"
          title="Simple Pricing for Every Stage"
          description="Choose the plan that fits your business needs."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.title}
              data-aos="zoom-in"
              className={`relative rounded-3xl border p-8 transition-all duration-500 ${
                plan.featured
                  ? "scale-105 border-indigo-600 bg-white shadow-2xl shadow-indigo-100"
                  : "border-slate-200 bg-white hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-100/40"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold text-slate-900">
                {plan.title}
              </h3>

              <p className="mt-2 text-slate-500">{plan.description}</p>

              <div className="mt-8">
                <span className="text-6xl font-bold">{plan.price}</span>
                <span className="text-slate-500">/month</span>
              </div>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check
                      className="text-green-500"
                      size={18}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                 size="lg"
                className="mt-10 w-full"
                variant={plan.featured ? "primary" : "outline"}
              >
                {plan.button}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;