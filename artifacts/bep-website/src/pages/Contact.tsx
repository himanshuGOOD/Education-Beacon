import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, CheckCircle, Linkedin, Instagram } from "lucide-react";
import { FaTwitter } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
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
              Contact Us
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
              Let&rsquo;s talk.
            </h1>
            <p className="mt-5 text-white/70 text-lg max-w-xl mx-auto leading-relaxed">
              Whether you want to donate, partner, volunteer, or just learn more — we&rsquo;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-5 gap-12"
          >
            {/* Form */}
            <motion.div variants={fadeUp} className="md:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl border border-border p-12 text-center shadow-sm"
                  data-testid="contact-success"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Message received!</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    Thank you for reaching out. We&rsquo;ll get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  data-testid="form-contact"
                  className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-5"
                >
                  <h2 className="text-2xl font-bold text-foreground mb-2">Send us a message</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-2">
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        data-testid="input-contact-name"
                        className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-2">
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        data-testid="input-contact-email"
                        className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="What&rsquo;s this about?"
                      data-testid="input-contact-subject"
                      className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about yourself and how you&rsquo;d like to get involved..."
                      data-testid="input-contact-message"
                      className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="button-contact-submit"
                    className="w-full bg-accent text-white px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-accent/90 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div variants={fadeUp} className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-border p-7 shadow-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Mail size={20} className="text-primary" />
                </div>
                <h3 className="font-bold text-foreground">Email Us</h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  For general inquiries, partnerships, or media requests, send us a message using the form.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-border p-7 shadow-sm">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <MessageSquare size={20} className="text-accent" />
                </div>
                <h3 className="font-bold text-foreground">Follow Our Work</h3>
                <p className="mt-2 text-muted-foreground text-sm mb-5">
                  The best way to stay connected and see our students&rsquo; progress is through our social channels.
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://x.com/BahiniEdProject"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-link-twitter"
                    className="w-9 h-9 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors flex items-center justify-center text-muted-foreground"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={15} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/bahinieducationproject/posts/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-link-linkedin"
                    className="w-9 h-9 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors flex items-center justify-center text-muted-foreground"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={15} />
                  </a>
                  <a
                    href="https://www.instagram.com/bahinieducationproject/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-link-instagram"
                    className="w-9 h-9 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors flex items-center justify-center text-muted-foreground"
                    aria-label="Instagram"
                  >
                    <Instagram size={15} />
                  </a>
                </div>
              </div>

              <div className="bg-secondary rounded-2xl border border-border p-7">
                <h3 className="font-bold text-foreground">Looking to partner?</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                  We collaborate with universities, NGOs, and corporate partners. Tell us about
                  your organization and ideas in your message.
                </p>
                <a
                  href="https://bahinieducationproject.org/donate/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-link-donate"
                  className="inline-flex items-center gap-2 mt-4 text-accent font-semibold text-sm"
                >
                  Donate instead
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
