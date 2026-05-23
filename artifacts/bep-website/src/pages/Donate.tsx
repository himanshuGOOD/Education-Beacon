import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Heart, ArrowRight, ExternalLink, ChevronDown, Check } from "lucide-react";

const presetAmounts = [25, 50, 100, 250, 500, 1000];

const impactMap: Record<number, string> = {
  25: "one month of school supplies and course materials for a bahini.",
  50: "two months of essential learning materials.",
  100: "three months of mentorship and skill-building sessions.",
  250: "half a year of full school enrollment for one girl.",
  500: "one full year of high school for a girl in Parbat — the most impactful gift.",
  1000: "two girls to attend school for a full year.",
};

function getImpact(amount: number): string {
  if (amount <= 0) return "Choose an amount to see your impact.";
  if (amount < 25) return `${amount > 0 ? "your generous gift" : "every dollar"} helps keep a girl in school.`;
  const key = presetAmounts.slice().reverse().find((k) => amount >= k) ?? 25;
  const extra = amount > key ? ` Plus more — every extra dollar makes a difference.` : "";
  return impactMap[key] + extra;
}

const faqs = [
  {
    q: "Is my donation tax-deductible?",
    a: "Yes. The Bahini Education Project is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law. You'll receive a receipt via email.",
  },
  {
    q: "How is my donation used?",
    a: "The majority of donations go directly to student scholarships — covering tuition, fees, and materials. A small portion supports operational costs like volunteer coordination and program materials. We maintain full transparency in our annual reports.",
  },
  {
    q: "Can I set up a recurring donation?",
    a: "Yes. You can set up monthly or annual recurring donations on our donation page. Monthly donors help us plan ahead and provide consistent support to our students throughout the school year.",
  },
  {
    q: "Can I donate in honor of someone?",
    a: "Absolutely. You can dedicate your gift to someone special. Please mention it in the donation notes on our giving page and we'll acknowledge it in our records.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards, as well as PayPal and bank transfers through our secure giving platform. All transactions are encrypted and processed safely.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        data-testid={`faq-toggle-${q.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <span className="font-semibold text-foreground pr-4">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={20} className="text-muted-foreground flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Donate() {
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");

  const displayAmount = selected ?? (custom ? Number(custom) : 0);
  const impactText = getImpact(displayAmount);

  const handleCustomChange = (val: string) => {
    setCustom(val.replace(/[^0-9]/g, ""));
    setSelected(null);
  };

  const handlePreset = (amount: number) => {
    setSelected(amount === selected ? null : amount);
    setCustom("");
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 bg-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-900/40 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Heart size={40} className="mx-auto mb-6 text-white/80" />
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">Your gift changes lives.</h1>
            <p className="mt-5 text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              For just $500 a year, you can sponsor a girl&rsquo;s entire high school education in Nepal — breaking the cycle of poverty and opening doors that would otherwise stay closed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Donation Widget */}
      <section className="py-16 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-3xl border border-border shadow-xl p-8"
            data-testid="donation-widget"
          >
            <h2 className="text-2xl font-bold text-foreground text-center">Choose your gift</h2>

            {/* Frequency toggle */}
            <div className="flex bg-secondary rounded-full p-1 mt-6">
              {(["once", "monthly"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFrequency(f)}
                  data-testid={`frequency-${f}`}
                  className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    frequency === f ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f === "once" ? "One-time" : "Monthly"}
                </button>
              ))}
            </div>

            {/* Amount presets */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {presetAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handlePreset(amount)}
                  data-testid={`preset-amount-${amount}`}
                  className={`relative py-4 rounded-2xl text-center font-bold text-lg border-2 transition-all ${
                    selected === amount
                      ? "border-accent bg-accent text-white shadow-md scale-[1.03]"
                      : "border-border bg-secondary text-foreground hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  {selected === amount && (
                    <Check size={14} className="absolute top-2 right-2 text-white/80" />
                  )}
                  ${amount}
                  {amount === 500 && (
                    <span className={`block text-xs font-normal mt-0.5 ${selected === amount ? "text-white/70" : "text-accent"}`}>
                      Most impact
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <div className="mt-4 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Custom amount"
                value={custom}
                onChange={(e) => handleCustomChange(e.target.value)}
                data-testid="input-custom-amount"
                className={`w-full pl-8 pr-4 py-4 border-2 rounded-2xl text-sm font-medium focus:outline-none transition-colors bg-secondary ${
                  custom ? "border-primary" : "border-border"
                }`}
              />
            </div>

            {/* Impact display */}
            <AnimatePresence mode="wait">
              {displayAmount > 0 && (
                <motion.div
                  key={displayAmount}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 bg-primary/8 border border-primary/20 rounded-2xl px-5 py-4"
                  data-testid="impact-display"
                >
                  <p className="text-sm text-foreground leading-relaxed">
                    <span className="font-bold text-primary">${displayAmount}{frequency === "monthly" ? "/mo" : ""}</span> will fund{" "}
                    <span className="font-medium">{impactText}</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Donate button */}
            <a
              href="https://bahinieducationproject.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-donate-widget"
              className="mt-6 w-full flex items-center justify-center gap-3 bg-accent text-white py-4 rounded-full text-base font-bold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Heart size={20} />
              {displayAmount > 0
                ? `Give $${displayAmount}${frequency === "monthly" ? "/month" : ""}`
                : "Donate on Our Giving Page"}
              <ExternalLink size={16} className="opacity-60" />
            </a>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Secure payment · 501(c)(3) tax-deductible · No fees
            </p>
          </motion.div>
        </div>
      </section>

      {/* What giving covers */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold text-foreground">What your gift does</h2>
            <p className="mt-3 text-muted-foreground">Click any amount above to see your exact impact.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {presetAmounts.map((amount, i) => (
              <motion.button
                key={amount}
                onClick={() => { setSelected(amount); setCustom(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                data-testid={`impact-card-${amount}`}
                className={`text-left bg-white rounded-2xl border-2 p-6 transition-all cursor-pointer ${
                  selected === amount ? "border-accent shadow-md" : "border-border hover:border-primary/40"
                }`}
              >
                <p className={`text-3xl font-bold ${selected === amount ? "text-accent" : "text-primary"}`}>
                  ${amount}
                </p>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{impactMap[amount]}</p>
                {selected === amount && (
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                    <Check size={12} /> Selected
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Donation FAQ</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Other ways */}
      <section className="py-20 bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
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
