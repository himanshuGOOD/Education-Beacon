import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Heart, Globe, GraduationCap } from "lucide-react";
import womenStudyingImg from "@assets/photos/women-studying.jpg";
import groupLearningImg from "@assets/photos/group-learning.jpg";
import booksStudyImg from "@assets/photos/books-study.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const values = [
  {
    icon: Heart,
    title: "Community-Centered",
    description:
      "We listen to the communities we serve and build programs in partnership with local schools, families, and healthcare workers.",
  },
  {
    icon: GraduationCap,
    title: "Education First",
    description:
      "We believe that educating girls is one of the highest-impact investments a society can make — for families, communities, and nations.",
  },
  {
    icon: Globe,
    title: "Global Partnerships",
    description:
      "From UBC in Canada to local NGOs in Nepal, we build bridges across borders to amplify our impact.",
  },
];

const team = [
  {
    name: "BEP Founders",
    role: "Leadership Team",
    description:
      "Founded by people passionate about girls' education in South Asia, BEP was built on the belief that financial barriers shouldn't determine a girl's future.",
  },
  {
    name: "Nepali Women Trainers",
    role: "On-the-Ground Team",
    description:
      "We hire university-educated Nepali women as trainers, tutors, and mentors — providing role models and culturally grounded support for our bahinis.",
  },
  {
    name: "UBC CHBE Student Teachers",
    role: "STEM Program",
    description:
      "University of British Columbia engineering students under Dr. Pranav Chintalapati deliver interactive STEM workshops to our students remotely.",
  },
  {
    name: "Local Healthcare Workers",
    role: "Hygiene Program",
    description:
      "Partnering with local healthcare professionals to deliver accurate, compassionate health education to girls across our partner schools.",
  },
];

export default function Team() {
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
              Our Story
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
              Why we started — and why it matters.
            </h1>
            <p className="mt-5 text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              The Bahini Education Project was founded on a simple but urgent belief: every girl in Nepal
              deserves the chance to finish high school.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeUp}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                How We Started
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                A problem we couldn&rsquo;t look away from.
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                When UNICEF reported that only 28% of girls in Nepal finish grades 11 and 12, the founders
                of the Bahini Education Project knew they had to act. In Parbat district, the situation
                was even starker: girls who wanted to continue their education beyond grade 10 faced
                tuition fees their families simply couldn&rsquo;t afford.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The solution was straightforward: remove the financial barrier. With a scholarship
                covering approximately $500/year per student, girls who would have had to stop their
                education could stay in school, graduate, and pursue higher education.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                What started as a scholarship program quickly grew to include health education,
                skill-building, STEM workshops, and partnerships with universities and local
                healthcare workers — because girls need more than just tuition.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <img
                src={womenStudyingImg}
                alt="Women studying together"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-lg border border-border p-5 max-w-[190px]">
                <p className="text-3xl font-bold text-accent">28%</p>
                <p className="text-xs text-muted-foreground mt-1 leading-snug">
                  of girls in Nepal finish grades 11 &amp; 12. We&rsquo;re changing that.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { value: "28%", label: "Girls in Nepal who finish grades 11 & 12", color: "text-accent", bg: "bg-accent/10 border-accent/20" },
              { value: "$500", label: "Annual cost of high school in Parbat, Nepal", color: "text-primary", bg: "bg-primary/10 border-primary/20" },
              { value: "100%", label: "Of our scholars retained every year", color: "text-foreground", bg: "bg-white border-border" },
            ].map((s) => (
              <motion.div key={s.value} variants={fadeUp} className={`rounded-2xl border p-7 text-center ${s.bg}`}>
                <p className={`text-4xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">What drives us.</h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-secondary rounded-2xl border border-border p-8"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                  <value.icon size={22} className="text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{value.title}</h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-14"
          >
            <motion.div variants={fadeUp}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                Our Team
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
                The people behind the mission.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                BEP is built by passionate people across two continents — with local Nepali educators
                and healthcare workers at the core, supported by an international team of volunteers
                and university partners.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <img
                src={groupLearningImg}
                alt="Group learning session"
                className="w-full h-36 object-cover rounded-xl"
              />
              <img
                src={booksStudyImg}
                alt="Students with books"
                className="w-full h-36 object-cover rounded-xl"
              />
            </motion.div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                data-testid={`card-team-${member.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-white rounded-2xl border border-border p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold text-lg">
                    {member.name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{member.name}</h3>
                    <p className="text-xs font-semibold text-primary mt-0.5 uppercase tracking-wide">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1a1a2e] text-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">Join us in this work.</h2>
          <p className="mt-5 text-white/70 text-lg">
            Whether you donate, volunteer, or partner with us — you become part of the story.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://bahinieducationproject.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-button-donate"
              className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded-full font-semibold hover:bg-accent/90 transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Heart size={18} />
              Donate
            </a>
            <Link
              href="/get-involved"
              data-testid="cta-button-get-involved"
              className="w-full sm:w-auto border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              Get Involved <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
