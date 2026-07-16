import Button from "@/components/common/Button";


const Hero = () => {
  return (
    <section id="hero" className="animate-fade-in relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Background Blur */}
      <div className="absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-32 text-center lg:px-8">
        {/* Badge */}
        <span className="mb-6 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
          🚀 All-in-One Website Builder
        </span>

        {/* Heading */}
        <h1 className="max-w-5xl text-5xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl lg:text-8xl">
          Build Websites That{" "}
          <span className="text-indigo-600">Grow Your Business</span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-600 md:text-2xl">
          Create beautiful websites, landing pages, funnels, memberships, online
          courses, CRM workflows and digital products — all from one powerful
          platform.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg">Start Building Free</Button>

          <Button variant="outline" size="lg">
            Book a Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid w-full max-w-4xl grid-cols-2 gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-4">
          <div>
            <h3 className="text-3xl font-bold text-slate-900">10K+</h3>
            <p className="mt-2 text-slate-500">Businesses</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">50K+</h3>
            <p className="mt-2 text-slate-500">Pages Published</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">99.9%</h3>
            <p className="mt-2 text-slate-500">Uptime</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">24/7</h3>
            <p className="mt-2 text-slate-500">Support</p>
          </div>
        </div>
        {/* Dashboard Preview */}
        <div className="mt-16 w-full max-w-6xl">
          <img
            src="/dashboard-preview.png"
            alt="KEA Builder Dashboard"
           className="w-full rounded-3xl border border-slate-200 shadow-2xl shadow-indigo-200 transition-all duration-500 hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
