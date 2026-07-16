const Footer = () => {
  return (
    <footer className="bg-slate-950 py-16 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-4 lg:px-8">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            KEA<span className="text-indigo-500">Builder</span>
          </h2>

          <p className="mt-4 leading-7">
            Build websites, funnels, CRM, memberships and digital products —
            all in one place.
          </p>
        </div>

        {/* Product */}
        <div>
          <h3 className="mb-5 font-semibold text-white">Product</h3>

          <ul className="space-y-3">
            <li>Features</li>
            <li>Pricing</li>
            <li>Templates</li>
            <li>Integrations</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-5 font-semibold text-white">Company</h3>

          <ul className="space-y-3">
            <li>About</li>
            <li>Blog</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="mb-5 font-semibold text-white">Resources</h3>

          <ul className="space-y-3">
            <li>Help Center</li>
            <li>Documentation</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-8 text-center text-sm">
        © 2026 KEA Builder. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;