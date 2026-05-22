import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Handshake, Megaphone, Mail, CheckCircle, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const ways = [
  {
    icon: Heart,
    color: "bg-rose-100",
    iconColor: "text-accent",
    title: "Donate",
    description:
      "A one-time or recurring gift directly funds scholarships, hygiene education, and skill-building programs. Every $500 sponsors a girl for a full year of high school.",
    cta: "Donate Now",
    href: "https://bahinieducationproject.org/donate/",
    external: true,
  },
  {
    icon: Handshake,
    color: "bg-blue-100",
    iconColor: "text-primary",
    title: "Partner With Us",
    description:
      "If you represent a university, NGO, corporate CSR program, or community organization, we&rsquo;d love to collaborate. We&rsquo;re especially interested in STEM education, health, and women&rsquo;s empowerment partnerships.",
    cta: "Get in Touch",
    href: "/contact",
    external: false,
  },
  {
    icon: Megaphone,
    color: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "Spread the Word",
    description:
      "Share our mission with your network. Follow us on social media, share our posts, and help us reach more potential donors, volunteers, and partners.",
    cta: "Follow on Instagram",
    href: "https://www.instagram.com/bahinieducationproject/",
    external: true,
  },
  {
    icon: Mail,
    color: "bg-violet-100",
    iconColor: "text-violet-600",
    title: "Join Our Newsletter",
    description:
      "Stay up to date on student progress, new programs, and ways to get involved. We send thoughtful, infrequent updates — no spam.",
    cta: "Subscribe Below",
    href: "#newsletter",
    external: false,
  },
];

export default function GetInvolved() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 bg-[#1a1a2e] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Get Involved
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
              There are many ways to make a difference.
            </h1>
            <p className="mt-5 text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you give financially, volunteer your expertise, or simply share our story —
              you help girls in Nepal finish school.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {ways.map((way) => (
              <motion.div
                key={way.title}
                variants={fadeUp}
                data-testid={`card-way-${way.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-white rounded-2xl border border-border p-8 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className={`w-12 h-12 ${way.color} rounded-xl flex items-center justify-center mb-5`}>
                  <way.icon size={22} className={way.iconColor} />
                </div>
                <h3 className="text-xl font-bold text-foreground">{way.title}</h3>
                <p
                  className="mt-3 text-muted-foreground text-sm leading-relaxed flex-1"
                  dangerouslySetInnerHTML={{ __html: way.description }}
                />
                <div className="mt-6">
                  {way.external ? (
                    <a
                      href={way.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`button-way-${way.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                    >
                      {way.cta} <ArrowRight size={14} />
                    </a>
                  ) : way.href === "#newsletter" ? (
                    <a
                      href="#newsletter"
                      data-testid={`button-way-${way.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                    >
                      {way.cta} <ArrowRight size={14} />
                    </a>
                  ) : (
                    <a
                      href={way.href}
                      data-testid={`button-way-${way.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                    >
                      {way.cta} <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Collaboration Banner */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#1a1a2e] text-white rounded-3xl p-10 md:p-14 text-center"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Are you an organization working towards girls&rsquo; education?
              </h2>
              <p className="mt-5 text-white/70 text-lg max-w-2xl mx-auto">
                We are actively collaborating with nonprofits and creative partners to maximize
                our impact on girls&rsquo; education in rural Nepal. Let&rsquo;s build something together.
              </p>
              <a
                href="/contact"
                data-testid="button-collaborate"
                className="inline-flex items-center gap-2 mt-8 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg"
              >
                Start a Conversation <ArrowRight size={18} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Newsletter
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Join our community.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Get updates on student progress, new programs, and ways to support. We send
              thoughtful emails — never spam.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 flex items-center justify-center gap-3 text-primary font-semibold"
                data-testid="newsletter-success"
              >
                <CheckCircle size={24} />
                You&rsquo;re subscribed! Thank you for joining us.
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-8 flex gap-3" data-testid="form-newsletter">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  data-testid="input-newsletter-email"
                  className="flex-1 px-5 py-3 border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-secondary"
                />
                <button
                  type="submit"
                  data-testid="button-newsletter-submit"
                  className="bg-accent text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-accent/90 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
