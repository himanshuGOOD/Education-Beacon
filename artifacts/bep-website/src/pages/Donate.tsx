import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, ArrowRight, ExternalLink } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const impacts = [
  {
    amount: "$25",
    description: "Covers school supplies and course materials for one month.",
    color: "border-blue-200 bg-blue-50",
    labelColor: "text-primary",
  },
  {
    amount: "$100",
    description: "Funds three months of mentorship and skill-building sessions.",
    color: "border-amber-200 bg-amber-50",
    labelColor: "text-amber-700",
  },
  {
    amount: "$250",
    description: "Supports half a year of full school enrollment for one bahini.",
    color: "border-rose-200 bg-rose-50",
    labelColor: "text-accent",
  },
  {
    amount: "$500",
    description: "Sponsors one full year of high school for a girl in Parbat.",
    color: "border-violet-200 bg-violet-50",
    labelColor: "text-violet-700",
    featured: true,
  },
];

const faqs = [
  {
    q: "Is my donation tax-deductible?",
    a: "Yes. The Bahini Education Project is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law.",
  },
  {
    q: "How is my donation used?",
    a: "The majority of donations go directly to student scholarships — covering tuition, fees, and materials. A small portion supports operational costs like volunteer coordination and program materials.",
  },
  {
    q: "Can I set up a recurring donation?",
    a: "Yes. You can set up monthly or annual recurring donations on our donation page. Monthly donors help us plan ahead and provide consistent support to our students.",
  },
  {
    q: "Can I donate in honor of someone?",
    a: "Absolutely. You can dedicate your gift to someone special. Please mention it in the donation notes.",
  },
];

export default function Donate() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 bg-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-900/40 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Heart size={40} className="mx-auto mb-6 text-white/80" />
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              Your gift changes lives.
            </h1>
            <p className="mt-5 text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              For just $500 a year, you can sponsor a girl&rsquo;s entire high school education in Nepal —
              breaking the cycle of poverty and opening doors that would otherwise stay closed.
            </p>
            <a
              href="https://bahinieducationproject.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-button-donate"
              className="inline-flex items-center gap-3 mt-10 bg-white text-accent px-10 py-4 rounded-full text-base font-bold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <Heart size={20} />
              Donate on Our Giving Page
              <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Impact tiers */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              What Your Gift Does
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Every dollar is meaningful.
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {impacts.map((tier) => (
              <motion.div
                key={tier.amount}
                variants={fadeUp}
                data-testid={`card-impact-${tier.amount}`}
                className={`rounded-2xl border-2 p-7 ${tier.color} ${tier.featured ? "ring-2 ring-violet-400 ring-offset-2" : ""} flex flex-col`}
              >
                {tier.featured && (
                  <span className="text-xs font-bold text-violet-700 uppercase tracking-widest mb-3">
                    Most Impactful
                  </span>
                )}
                <p className={`text-4xl font-bold ${tier.labelColor}`}>{tier.amount}</p>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed flex-1">
                  {tier.description}
                </p>
                <a
                  href="https://bahinieducationproject.org/donate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`button-donate-${tier.amount}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-white border border-border text-foreground px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  Give {tier.amount}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-secondary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Donation FAQ
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {faqs.map((faq) => (
              <motion.div
                key={faq.q}
                variants={fadeUp}
                data-testid={`faq-${faq.q.toLowerCase().substring(0, 30).replace(/\s+/g, "-")}`}
                className="bg-white rounded-2xl border border-border p-7"
              >
                <h3 className="font-bold text-foreground">{faq.q}</h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Other ways */}
      <section className="py-20 bg-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl font-bold text-foreground">Not ready to donate?</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            There are still many meaningful ways to support our mission.
          </p>
          <Link
            href="/get-involved"
            data-testid="button-other-ways"
            className="inline-flex items-center gap-2 mt-8 bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1a1a2e]/90 transition-all shadow-md"
          >
            Other Ways to Help <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
