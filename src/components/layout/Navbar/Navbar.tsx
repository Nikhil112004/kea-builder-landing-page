import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import { navigation } from "@/constants/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

useEffect(() => {
  const handleScroll = () => {
    const sections = document.querySelectorAll("section[id]");

    sections.forEach((section) => {
      const htmlSection = section as HTMLElement;

      if (
        window.scrollY >= htmlSection.offsetTop - 120 &&
        window.scrollY < htmlSection.offsetTop + htmlSection.offsetHeight
      ) {
        setActiveSection(htmlSection.id);
      }
    });
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold tracking-tight text-slate-900">
          KEA<span className="text-indigo-600">Builder</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
  activeSection === item.href.replace("#", "")
    ? "text-indigo-600"
    : "text-slate-600 hover:text-slate-900"
}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button>Start Free</Button>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-4 py-3 text-slate-700 transition hover:bg-slate-100"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <div className="mt-4">
              <Button fullWidth>Start Free</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;