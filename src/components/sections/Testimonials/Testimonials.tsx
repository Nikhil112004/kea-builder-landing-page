import SectionHeading from "@/components/sections/SectionHeading";
import { testimonials } from "@/constants/testimonials";

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          badge="Testimonials"
          title="Loved by Businesses Worldwide"
          description="Hear what our customers have to say."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
             data-aos="fade-up"
              key={item.name}
             className="rounded-3xl border border-slate-200 bg-slate-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-100/40"
            >
              <p className="italic leading-7 text-slate-600">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h4 className="font-bold text-slate-900">
                  {item.name}
                </h4>

                <p className="text-sm text-slate-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;