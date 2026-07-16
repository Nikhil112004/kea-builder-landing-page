import Button from "@/components/common/Button";

const CTA = () => {
  return (
    <section id="cta" className="relative overflow-hidden py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700" />

      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-5xl font-bold text-white">
          Ready to Build Your Next Website?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
          Join thousands of businesses already growing with KEA Builder.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button
            size="lg"
            className="bg-white !text-indigo-700 hover:bg-slate-100"
          >
            Start Building Free
          </Button>

          <Button
  size="lg"
  variant="outline"
  className="!border-white !bg-transparent !text-white hover:!bg-white hover:!text-indigo-700"
>
  Book Demo
</Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;