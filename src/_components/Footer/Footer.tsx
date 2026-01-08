// components/Footer.tsx
import Link from "next/link";
import Logo from "@/customComp/Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Overview", href: "/about" },
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Careers", href: "/careers" },
    { label: "Help", href: "/help" },
    { label: "Privacy", href: "/privacy" },
  ];

  const legalLinks = [
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Cookies", href: "/cookies" },
  ];

  return (
    <footer className="bg-[#2C0F0F] text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        {/* Top Section: Logo + Nav */}
        <div className="flex flex-col items-center text-center space-y-10">
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Logo height={30} />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-orange-300 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-white/10" />

        {/* Bottom Section: Copyright + Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {currentYear} Untitled UI. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
