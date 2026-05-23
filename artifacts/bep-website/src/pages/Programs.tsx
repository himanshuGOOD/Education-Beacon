import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, Droplets, Zap, Microscope, ArrowRight, Heart, ChevronRight } from "lucide-react";
import studentReadingImg from "@assets/photos/student-reading.jpg";
import booksStudyImg from "@assets/photos/books-study.jpg";
import womenStudyingImg from "@assets/photos/women-studying.jpg";
import stemLabImg from "@assets/photos/stem-lab.jpg";
import studentsClassroomImg from "@assets/photos/students-classroom.jpg";

const programs = [
  {
    id: "scholarship",
    icon: BookOpen,
    color: "bg-blue-100",
    activeColor: "bg-primary",
    iconColor: "text-primary",
    tabAccent: "border-primary text-primary",
    title: "Scholarship Program",
    tagline: "Supporting girls from grade 9 through grade 12",
    image: studentReadingImg,
    imageAlt: "Student reading a book",
    stats: [
      { value: "14", label: "Students enrolled" },
      { value: "$500", label: "Cost per year" },
      { value: "100%", label: "Retention rate" },
    ],
    bullets: [
      "Full tuition, fees, books, and course materials",
      "Covers grades 9 through 12 (senior secondary)",
      "~$500/year per student — 100% goes to scholars",
      "Targeting girls in Parbat district, Nepal",
      "100% retention — no scholar has dropped out",
    ],
    description:
      "The Scholarship Program fully covers the cost of education for our students, including tuition, fees, and essential course materials like books and supplies. In Parbat, Nepal, grades beyond grade 10 are not free — they cost approximately $500 per year, an impossible burden for most families. Our goal is to remove that barrier entirely so every bahini can graduate and pursue higher education.",
    cta: { label: "Donate to Support a Bahini", href: "https://bahinieducationproject.org/donate/", external: true },
  },
  {
    id: "hygiene",
    icon: Droplets,
    color: "bg-rose-100",
    activeColor: "bg-accent",
    iconColor: "text-accent",
    tabAccent: "border-accent text-accent",
    title: "Hygiene Project",
    tagline: "Health education and improved school facilities",
    image: booksStudyImg,
    imageAlt: "Students with educational materials",
    stats: [
      { value: "50+", label: "Hours of education" },
      { value: "4", label: "Partner schools" },
      { value: "100%", label: "Focus on dignity & safety" },
    ],
    bullets: [
      "Nutrition, menstrual hygiene, and reproductive health education",
      "Sexual and environmental health awareness",
      "Improved toilet facilities with privacy and clean water",
      "Led by local healthcare workers and volunteers",
      "Empowering girls to make informed health decisions",
    ],
    description:
      "We educate girls on nutrition, sexual and reproductive health, menstrual hygiene management, and environmental conservation. We work with schools to improve sanitation facilities — focusing on privacy, clean water, and hygienic disposal systems. Partnering with local healthcare workers, our volunteers provide accurate information so girls can make informed decisions about their health and well-being.",
    cta: { label: "Partner With Us", href: "/get-involved", external: false },
  },
  {
    id: "skill-building",
    icon: Zap,
    color: "bg-amber-100",
    activeColor: "bg-amber-500",
    iconColor: "text-amber-600",
    tabAccent: "border-amber-500 text-amber-600",
    title: "Skill Building",
    tagline: "Leadership, English, computer skills & entrepreneurship",
    image: womenStudyingImg,
    imageAlt: "Women in a skill-building workshop",
    stats: [
      { value: "30+", label: "Students enrolled" },
      { value: "100%", label: "Nepali women trainers" },
      { value: "6", label: "Skill areas" },
    ],
    bullets: [
      "Computer literacy and digital skills",
      "English language proficiency",
      "Entrepreneurship and financial literacy",
      "Leadership and communication development",
      "Trained by university-educated Nepali women",
    ],
    description:
      "We offer programs focused on tutoring, mentorship, and skills development. Training areas include computer skills, entrepreneurship, financial literacy, English proficiency, and health and wellness. We prioritize communication and leadership development, bringing in qualified experts. By hiring university-educated Nepali women as trainers, we also provide powerful role models for our bahinis.",
    cta: { label: "Meet Our Team", href: "/team", external: false },
  },
  {
    id: "ubc-stem",
    icon: Microscope,
    color: "bg-violet-100",
    activeColor: "bg-violet-600",
    iconColor: "text-violet-600",
    tabAccent: "border-violet-500 text-violet-600",
    title: "UBC × STEM",
    tagline: "Interactive STEM workshops with UBC engineering students",
    image: stemLabImg,
    imageAlt: "STEM learning session",
    stats: [
      { value: "30+", label: "Students enrolled" },
      { value: "70+", label: "Hours of courses" },
      { value: "UBC", label: "University partner" },
    ],
    bullets: [
      "Partnership with UBC Dept. of Chemical & Biological Engineering",
      "Led by student teachers under Dr. Pranav Chintalapati",
      "Pre-recorded + live interactive sessions",
      "Math: Calculus, Trigonometry, Algebra",
      "Science: Chemistry, Physics, Biology + English",
    ],
    description:
      "Since June 2024, BEP has partnered with UBC CHBE to deliver interactive STEM workshops to young women in Nepal. Led by engineering student teachers, these sessions combine pre-recorded lessons with live classes to foster critical thinking and teamwork. The curriculum is customized to support students as they transition to higher grades.",
    cta: { label: "Collaborate With Us", href: "/get-involved", external: false },
  },
];

export default function Programs() {
  const [activeId, setActiveId] = useState(programs[0].id);
  const active = programs.find((p) => p.id === activeId)!;

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-20 bg-[#1a1a2e] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={studentsClassroomImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1a1a2e]/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Programs</span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">Four pillars of support.</h1>
            <p className="mt-5 text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              We address every barrier that stands between a girl and her education — financial, health-related, and skills-based.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="sticky top-16 z-40 bg-white border-b border-border shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex overflow-x-auto scrollbar-none gap-1 py-1">
            {programs.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                data-testid={`tab-program-${p.id}`}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap rounded-lg transition-all flex-shrink-0 ${
                  activeId === p.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <p.icon size={16} />
                {p.title}
                {activeId === p.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Program Content */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
              data-testid={`section-program-${activeId}`}
            >
              {/* Left: Info */}
              <div>
                <div className={`w-14 h-14 ${active.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <active.icon size={28} className={active.iconColor} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">{active.title}</h2>
                <p className={`mt-2 text-sm font-semibold ${active.iconColor} border-l-2 ${active.tabAccent.split(" ")[0]} pl-3`}>
                  {active.tagline}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {active.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-secondary rounded-xl p-4 text-center"
                      data-testid={`stat-${activeId}-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-snug">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="mt-6 text-muted-foreground leading-relaxed text-[15px]">{active.description}</p>

                {/* Bullet list */}
                <ul className="mt-6 space-y-2.5">
                  {active.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-foreground">
                      <ChevronRight size={16} className={`${active.iconColor} mt-0.5 flex-shrink-0`} />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {active.cta.external ? (
                    <a
                      href={active.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`button-cta-${activeId}`}
                      className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition-all shadow-sm"
                    >
                      <Heart size={16} />
                      {active.cta.label}
                    </a>
                  ) : (
                    <Link
                      href={active.cta.href}
                      data-testid={`button-cta-${activeId}`}
                      className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all shadow-sm"
                    >
                      {active.cta.label} <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </div>

              {/* Right: Image + Program Navigator */}
              <div className="space-y-5">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    className="w-full h-64 object-cover"
                  />
                </div>

                {/* Other programs mini-nav */}
                <div className="bg-white border border-border rounded-2xl p-5">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                    Other Programs
                  </p>
                  <div className="space-y-2">
                    {programs
                      .filter((p) => p.id !== activeId)
                      .map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setActiveId(p.id)}
                          data-testid={`mini-nav-${p.id}`}
                          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-left group"
                        >
                          <div className={`w-8 h-8 ${p.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <p.icon size={16} className={p.iconColor} />
                          </div>
                          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {p.title}
                          </span>
                          <ArrowRight size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Are you working towards girls&rsquo; education?
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Bahini Education Project is collaborating with nonprofits and creative partners to maximize impact on girls&rsquo; education in rural Nepal.
          </p>
          <Link
            href="/get-involved"
            data-testid="button-get-involved"
            className="inline-flex items-center gap-2 mt-8 bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1a1a2e]/90 transition-all shadow-md"
          >
            Get Involved <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
