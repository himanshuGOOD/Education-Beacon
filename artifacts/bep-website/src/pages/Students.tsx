import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, ArrowRight, GraduationCap, Users, Star } from "lucide-react";
import studentsClassroomImg from "@assets/photos/students-classroom.jpg";
import writingStudyImg from "@assets/photos/writing-study.jpg";
import girlsEducationImg from "@assets/photos/girls-education.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const highlights = [
  {
    icon: GraduationCap,
    title: "14 Active Scholars",
    description:
      "Our current bahinis are enrolled in grades 9 through 12 across 4 partner schools in Parbat, Nepal.",
  },
  {
    icon: Star,
    title: "100% Retention Rate",
    description:
      "Every girl we have supported has stayed in school. Financial barriers no longer determine their future.",
  },
  {
    icon: Users,
    title: "50 Lives Impacted",
    description:
      "Each scholarship ripples outward — students, families, and communities all benefit from girls staying in school.",
  },
];

const grades = [
  { grade: "Grade 9", color: "bg-blue-100 text-blue-700", students: 4 },
  { grade: "Grade 10", color: "bg-amber-100 text-amber-700", students: 3 },
  { grade: "Grade 11", color: "bg-rose-100 text-rose-700", students: 4 },
  { grade: "Grade 12", color: "bg-violet-100 text-violet-700", students: 3 },
];

export default function Students() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-28 bg-[#1a1a2e] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={studentsClassroomImg}
            alt="Students in classroom"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e] via-[#1a1a2e]/80 to-transparent" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Our Bahinis
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight max-w-xl">
              Meet the girls we support.
            </h1>
            <p className="mt-5 text-white/70 text-lg max-w-xl leading-relaxed">
              &ldquo;Bahini&rdquo; means sister in Nepali. Each of our bahinis is proof that when you
              remove financial barriers, girls thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                data-testid={`card-highlight-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-white rounded-2xl border border-border p-8 text-center shadow-sm"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <item.icon size={26} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Photo feature */}
      <section className="bg-secondary py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          >
            <motion.div variants={fadeUp} className="relative">
              <img
                src={writingStudyImg}
                alt="Student writing"
                className="w-full h-72 object-cover rounded-2xl shadow-lg"
              />
              <img
                src={girlsEducationImg}
                alt="Girls in education program"
                className="absolute -bottom-6 -right-6 w-40 h-32 object-cover rounded-xl shadow-lg border-4 border-white hidden md:block"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                Real Stories
              </span>
              <h2 className="mt-3 text-3xl font-bold text-foreground">
                Every girl has a story worth telling.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our bahinis come from families who want to see their daughters succeed but
                face real financial constraints. Without BEP, many would have had to leave
                school after grade 10 — when education stops being free in Nepal.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                With a scholarship in hand, these girls show up every day, build skills,
                and are on track to be the first in their families to finish high school.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Grade Breakdown */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Students by grade</h2>
            <p className="mt-4 text-muted-foreground">14 scholars currently enrolled across 4 grades.</p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {grades.map((g) => (
              <motion.div
                key={g.grade}
                variants={fadeUp}
                data-testid={`card-grade-${g.grade.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-secondary rounded-2xl border border-border p-6 text-center"
              >
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${g.color}`}>
                  {g.grade}
                </span>
                <p className="text-4xl font-bold text-foreground">{g.students}</p>
                <p className="text-sm text-muted-foreground mt-1">students</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What scholarship covers */}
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
                What We Cover
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Everything a girl needs to stay in school.
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                In Parbat, Nepal, education beyond grade 10 is not free. A single year costs
                approximately <strong>$500</strong> — an impossible burden for most families.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our scholarship program eliminates this barrier entirely, covering tuition,
                fees, books, and all essential course materials from grade 9 through 12.
              </p>
              <a
                href="https://bahinieducationproject.org/donate/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-sponsor-student"
                className="inline-flex items-center gap-2 mt-8 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition-all shadow-sm"
              >
                <Heart size={16} />
                Sponsor a Student
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              {["Tuition fees", "Course materials & books", "School supplies", "Grade 9 through 12 coverage", "Academic support & mentorship", "Skill-building programs"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 bg-white rounded-xl border border-border px-5 py-4"
                    data-testid={`item-coverage-${item.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground font-medium text-sm">{item}</span>
                  </div>
                )
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent text-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">Help more girls stay in school.</h2>
          <p className="mt-5 text-white/80 text-lg">
            Your donation directly pays for a girl&rsquo;s education. At $500/year, every contribution
            makes a measurable difference.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://bahinieducationproject.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-button-donate"
              className="w-full sm:w-auto bg-white text-accent px-8 py-4 rounded-full text-base font-semibold hover:bg-white/90 transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Heart size={18} />
              Donate Now
            </a>
            <Link
              href="/get-involved"
              data-testid="cta-button-other-ways"
              className="w-full sm:w-auto border border-white/40 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              Other Ways to Help <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
