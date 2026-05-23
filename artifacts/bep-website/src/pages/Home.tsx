import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart, BookOpen, Droplets, Zap, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ogImagePath from "@assets/ogImage.jpg";
import girlsEducationImg from "@assets/photos/girls-education.jpg";
import groupLearningImg from "@assets/photos/group-learning.jpg";
import womenStudyingImg from "@assets/photos/women-studying.jpg";
import studentReadingImg from "@assets/photos/student-reading.jpg";
import studentsClassroomImg from "@assets/photos/students-classroom.jpg";

const stats = [
  { value: 4, suffix: "", label: "Partner Schools" },
  { value: 14, suffix: "", label: "Scholarship Awardees" },
  { value: 100, suffix: "%", label: "Retention Rate" },
  { value: 50, suffix: "+", label: "Students & Families Impacted" },
];

const testimonials = [
  {
    quote:
      "Girls' education is the single greatest investment a society can make. When a girl is educated, she reinvests in her family, her community, and her country.",
    attribution: "— UNICEF Global",
    bg: "bg-[#1a1a2e]",
    accent: "text-primary",
  },
  {
    quote:
      "Educating girls is not just the right thing to do — it's the smart thing to do. Every year of schooling increases a girl's future earnings by up to 10%.",
    attribution: "— World Bank Research",
    bg: "bg-accent",
    accent: "text-yellow-300",
  },
  {
    quote:
      "In Parbat, we saw girls who wanted nothing more than to stay in school. The only barrier was money. BEP removed that barrier.",
    attribution: "— BEP Founding Team",
    bg: "bg-primary",
    accent: "text-white",
  },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const programs = [
  {
    icon: BookOpen,
    title: "Scholarship Program",
    description:
      "Fully covering tuition, fees, books, and supplies for girls from grade 9 through grade 12 in Parbat, Nepal.",
    stat: "14 students enrolled",
    href: "/programs",
    color: "bg-blue-50",
    iconColor: "text-primary",
  },
  {
    icon: Droplets,
    title: "Hygiene Project",
    description:
      "Educating girls on menstrual health, nutrition, and reproductive health — and improving school sanitation facilities.",
    stat: "50+ hours of education",
    href: "/programs",
    color: "bg-rose-50",
    iconColor: "text-accent",
  },
  {
    icon: Zap,
    title: "Skill Building",
    description:
      "Computer skills, English language, entrepreneurship, and leadership programs led by university-educated Nepali women.",
    stat: "30+ students enrolled",
    href: "/programs",
    color: "bg-amber-50",
    iconColor: "text-amber-600",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[index];

  return (
    <div className={`${t.bg} text-white py-20 px-4 transition-colors duration-700`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Quote size={40} className="opacity-30" />
          <div className="flex items-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                data-testid={`testimonial-dot-${i}`}
                className={`rounded-full transition-all duration-300 ${
                  i === index ? "w-8 h-2.5 bg-white" : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <blockquote className="text-2xl sm:text-3xl font-semibold leading-snug text-white">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <p className={`mt-6 text-sm font-medium ${t.accent}`}>{t.attribution}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3 mt-10">
          <button
            onClick={() => go(-1)}
            data-testid="testimonial-prev"
            className="w-10 h-10 rounded-full border border-white/30 hover:bg-white/10 transition-colors flex items-center justify-center"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            data-testid="testimonial-next"
            className="w-10 h-10 rounded-full border border-white/30 hover:bg-white/10 transition-colors flex items-center justify-center"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={ogImagePath} alt="Students learning" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/80 via-[#1a1a2e]/60 to-[#1a1a2e]/85" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white pt-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <span className="inline-block bg-accent/90 text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-8">
              Parbat, Nepal
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
          >
            Every girl deserves{" "}
            <span className="text-primary">the chance</span>
            <br />
            to graduate.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-7 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            The Bahini Education Project supports girls in rural Nepal to stay in school,
            graduate grade 12, and pursue higher education and brighter futures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://bahinieducationproject.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-button-donate"
              className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Heart size={18} />
              Donate Now
            </a>
            <Link
              href="/programs"
              data-testid="hero-button-programs"
              className="w-full sm:w-auto border border-white/40 hover:border-white text-white px-8 py-4 rounded-full text-base font-semibold transition-all hover:bg-white/10 flex items-center justify-center gap-2"
            >
              Our Programs
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Impact</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">Real change, measurable results.</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                  className="text-center p-8 bg-secondary rounded-2xl cursor-default"
                >
                  <p className="text-4xl sm:text-5xl font-bold text-primary tabular-nums">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-medium text-muted-foreground leading-snug">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={girlsEducationImg}
                alt="Girls receiving education"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg p-5 border border-border max-w-[200px]">
                <p className="text-3xl font-bold text-accent">100%</p>
                <p className="text-xs text-muted-foreground mt-1 leading-snug">of our scholars have stayed in school</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photo Strip */}
      <section className="py-4 bg-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex gap-4 px-4 sm:px-6 max-w-6xl mx-auto"
        >
          {[studentsClassroomImg, studentReadingImg, womenStudyingImg].map((src, i) => (
            <div key={i} className="flex-1 overflow-hidden rounded-2xl aspect-video">
              <img
                src={src}
                alt="BEP students learning"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </motion.div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Programs</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">Holistic support for every bahini.</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              We address the financial, educational, and health barriers that keep girls from staying in school.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {programs.map((program) => (
              <motion.div
                key={program.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                data-testid={`card-program-${program.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="group bg-white rounded-2xl border border-border hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className={`w-12 h-12 ${program.color} rounded-xl flex items-center justify-center m-8 mb-0`}>
                  <program.icon size={24} className={program.iconColor} />
                </div>
                <div className="p-8 pt-5 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-foreground">{program.title}</h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed flex-1">{program.description}</p>
                  <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {program.stat}
                    </span>
                    <Link
                      href={program.href}
                      data-testid={`link-learn-more-${program.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      Learn more <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link
              href="/programs"
              data-testid="link-all-programs"
              className="inline-flex items-center gap-2 text-primary font-semibold border border-primary/30 px-6 py-3 rounded-full hover:bg-primary hover:text-white transition-all"
            >
              See All Programs <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonial Carousel */}
      <TestimonialCarousel />

      {/* UBC Collaboration Banner */}
      <section className="py-20 bg-[#1a1a2e] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeUp}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Collaboration</span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight">UBC &times; STEM Interactive</h2>
              <p className="mt-5 text-white/70 leading-relaxed">
                Since June 2024, we have partnered with the University of British Columbia&rsquo;s
                Department of Chemical and Biological Engineering to deliver hands-on STEM
                workshops to young women in Nepal.
              </p>
              <p className="mt-4 text-white/70 leading-relaxed">
                Led by student teachers under Dr. Pranav Chintalapati, these workshops
                combine pre-recorded lessons with live sessions to foster critical thinking
                and teamwork.
              </p>
              <div className="mt-8 flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-primary">30+</p>
                  <p className="text-white/60 text-sm mt-1">Students enrolled</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">70+</p>
                  <p className="text-white/60 text-sm mt-1">Hours of STEM courses</p>
                </div>
              </div>
              <Link
                href="/get-involved"
                data-testid="link-collaborate"
                className="inline-flex items-center gap-2 mt-8 text-white border border-white/30 px-6 py-3 rounded-full hover:bg-white hover:text-[#1a1a2e] transition-all font-semibold"
              >
                Collaborate With Us <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <img
                src={groupLearningImg}
                alt="Students in a STEM learning session"
                className="w-full h-72 object-cover rounded-2xl shadow-xl"
              />
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <h4 className="font-semibold text-white text-sm mb-1">Hands-On STEM</h4>
                  <p className="text-white/50 text-xs leading-relaxed">
                    Math, Science, and English tailored for grade 9–12 transition.
                  </p>
                </div>
                <div className="bg-primary/20 border border-primary/30 rounded-xl p-5">
                  <h4 className="font-semibold text-white text-sm mb-1">Partner With Us</h4>
                  <p className="text-white/50 text-xs leading-relaxed">
                    NGOs and universities welcome to collaborate.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Help a girl graduate.</h2>
          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            A single scholarship costs ~$500/year. Your donation directly covers tuition,
            fees, and materials for a girl who would otherwise have to leave school.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://bahinieducationproject.org/donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-button-donate"
              className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-accent/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Heart size={18} />
              Donate Now
            </a>
            <Link
              href="/get-involved"
              data-testid="cta-button-get-involved"
              className="w-full sm:w-auto border border-border text-foreground px-8 py-4 rounded-full text-base font-semibold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
            >
              Other Ways to Give <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
