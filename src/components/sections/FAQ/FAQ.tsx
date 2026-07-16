import SectionHeading from "@/components/sections/SectionHeading";
import { faqs } from "@/constants/faq";

const FAQ = () => {
  return (
    <section id="faq" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
        />

        <div className="mt-16 space-y-6">
          {faqs.map((faq) => (
            <details
            data-aos="fade-up"
              key={faq.question}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
            >
              <summary className="cursor-pointer text-lg font-semibold">
                {faq.question}
              </summary>

              <p className="mt-4 leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;