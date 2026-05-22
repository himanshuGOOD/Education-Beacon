import { Link } from "wouter";
import logoPath from "@assets/logo.png";
import { FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <img src={logoPath} alt="Bahini Education Project" className="h-12 w-auto brightness-200 invert mb-4" />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs mt-4">
              Supporting girls in Nepal to stay in school, graduate grade 12, and pursue higher education and brighter futures.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://x.com/BahiniEdProject"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-twitter"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center"
                aria-label="Twitter"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href="https://www.linkedin.com/company/bahinieducationproject/posts/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={16} />
              </a>
              <a
                href="https://www.instagram.com/bahinieducationproject/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Take Action</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://bahinieducationproject.org/donate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-link-donate"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  Donate
                </a>
              </li>
              <li>
                <Link href="/get-involved" data-testid="footer-link-get-involved" className="text-white/60 hover:text-white text-sm transition-colors">
                  Ways to Support
                </Link>
              </li>
              <li>
                <Link href="/programs" data-testid="footer-link-programs" className="text-white/60 hover:text-white text-sm transition-colors">
                  Our Programs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">About Us</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/team" data-testid="footer-link-story" className="text-white/60 hover:text-white text-sm transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/students" data-testid="footer-link-students" className="text-white/60 hover:text-white text-sm transition-colors">
                  Our Bahinis
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="footer-link-contact" className="text-white/60 hover:text-white text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; 2024 Bahini Education Project. All rights reserved.
            </p>
            <p className="text-white/30 text-xs">
              A registered 501(c)(3) nonprofit organization.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
