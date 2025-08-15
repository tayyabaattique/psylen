import { Link } from "wouter";
import { Leaf } from "lucide-react";

export default function Footer() {
  const activityLinks = [
    { href: "/doodle", label: "Digital Doodle" },
    { href: "/coloring", label: "Mindful Coloring" },
    { href: "/breathing", label: "Breathing Exercises" },
    { href: "/grounding", label: "Grounding Techniques" },
    { href: "/journal", label: "Reflective Journal" },
  ];

  const supportLinks = [
    { href: "/how-to-use", label: "How to Use" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/contact", label: "Contact Us" },
    { href: "/resources", label: "Mental Health Resources" },
  ];

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white" data-testid="footer">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-matcha to-sage rounded-full flex items-center justify-center">
                <Leaf className="text-white w-4 h-4" />
              </div>
              <h4 className="text-lg font-medium text-charcoal">Psylen</h4>
            </div>
            <p className="text-charcoal/70 text-sm leading-relaxed">
              Your companion for mental wellness and mindful living. Take time for yourself, every day.
            </p>
          </div>
          
          <div>
            <h5 className="font-medium text-charcoal mb-3">Activities</h5>
            <ul className="space-y-2 text-sm text-charcoal/70">
              {activityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-matcha transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-medium text-charcoal mb-3">Support</h5>
            <ul className="space-y-2 text-sm text-charcoal/70">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-matcha transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-6 text-center">
          <p className="text-sm text-charcoal/60">
            Made with 💚 for mental wellness • © 2025 Psylen
          </p>
        </div>
      </div>
    </footer>
  );
}
