import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, Droplets, Zap, Microscope, ArrowRight, Heart } from "lucide-react";
import studentReadingImg from "@assets/photos/student-reading.jpg";
import booksStudyImg from "@assets/photos/books-study.jpg";
import womenStudyingImg from "@assets/photos/women-studying.jpg";
import stemLabImg from "@assets/photos/stem-lab.jpg";
import studentsClassroomImg from "@assets/photos/students-classroom.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const programs = [
  {
    id: "scholarship",
    icon: BookOpen,
    color: "bg-blue-100",
    iconColor: "text-primary",
    accentColor: "border-primary",
    title: "Scholarship Program",
    tagline: "Supporting girls starting in grade 9 through grade 12",
    image: studentReadingImg,
    imageAlt: "Student reading a book",
    stats: [{ value: "14", label: "Students enrolled" }, { value: "$500", label: "Cost per year" }, { value: "100%", label: "Retention rate" }],
    description: `The Scholarship Program fully covers the cost of education for our students, including tuition, fees, and essential course materials like books and supplies. We support our bahinis from grade 9 all the way through high school.

This ensures that bahinis have the financial support necessary to pursue higher education in Parbat, Nepal, where grades beyond grade 10 are not free and cost approximately $500 per year.

Our goal is to empower bahinis to graduate from college with the skills needed to enter the workforce and make a positive impact in their communities.`,
    cta: { label: "Donate to Support a Bahini", href: "https://bahinieducationproject.org/donate/", external: true },
  },
  {
    id: "hygiene",
    icon: Droplets,
    color: "bg-rose-100",
    iconColor: "text-accent",
    accentColor: "border-accent",
    title: "Hygiene Project",
    tagline: "Empowering bahinis with health education and improved school facilities",
    image: booksStudyImg,
    imageAlt: "Students with educational materials",
    stats: [{ value: "50+", label: "Hours of education" }, { value: "4", label: "Partner schools" }, { value: "100%", label: "Focus on privacy & safety" }],
    description: `We educate girls on nutrition, sexual and reproductive health, menstrual hygiene management, and environmental conservation — equipping them with knowledge to lead healthier, more informed lives.

We work with schools to improve toilet facilities, focusing on privacy, clean water, and hygienic disposal systems for menstrual health.

Partnering with local healthcare workers, our volunteers provide girls with accurate information, empowering them to make informed decisions about their health and well-being. By advocating for these essential improvements, we aim to create a safer and more comfortable environment for girls to thrive.`,
    cta: { label: "Partner With Us", href: "/get-involved", external: false },
  },
  {
    id: "skill-building",
    icon: Zap,
    color: "bg-amber-100",
    iconColor: "text-amber-600",
    accentColor: "border-amber-500",
    title: "Skill Building",
    tagline: "Helping bahinis build leadership, English, and computer skills",
    image: womenStudyingImg,
    imageAlt: "Women in a skill-building workshop",
    stats: [{ value: "30+", label: "Students enrolled" }, { value: "100%", label: "Nepali women trainers" }, { value: "6", label: "Skill areas" }],
    description: `We offer programs that focus on tutoring, mentorship, and skills development to support the ongoing growth of our bahinis.

We design new skills-building activities and improve existing ones, offering training in areas like computer skills, entrepreneurship, financial literacy, English language proficiency, and health and wellness.

We prioritize communication and leadership development, bringing in qualified experts and trainers to guide our programs. We hire university-educated Nepali women as trainers, tutors, and mentors to provide the best support for our girls.`,
    cta: { label: "Meet Our Team", href: "/team", external: false },
  },
  {
    id: "ubc-stem",
    icon: Microscope,
    color: "bg-violet-100",
    iconColor: "text-violet-600",
    accentColor: "border-violet-500",
    title: "UBC × STEM Interactive",
    tagline: "Encouraging critical thinking and collaboration through STEM education",
    image: stemLabImg,
    imageAlt: "STEM learning session",
    stats: [{ value: "30+", label: "Students enrolled" }, { value: "70+", label: "Hours of STEM courses" }, { value: "UBC", label: "University partner" }],
    description: `Since June 2024, the Bahini Education Project has been partnering with University of British Columbia's Department of Chemical and Biological Engineering (UBC CHBE) to deliver interactive STEM workshops to young women in Nepal.

Led by student teachers under Dr. Pranav Chintalapati, these workshops aim to enhance interest and skills in Science, Technology, Engineering, and Mathematics.

The program combines pre-recorded lessons with live sessions, fostering critical thinking and teamwork. The customized curriculum integrates Math (Calculus, Trigonometry, Algebra), Science (Chemistry, Physics, Biology), and English — supporting students as they transition to higher grades.`,
    cta: { label: "Collaborate With Us", href: "/get-involved", external: false },
  },
];

export default function Programs() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 bg-[#1a1a2e] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={studentsClassroomImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1a1a2e]/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Our Programs
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
              Four pillars of support.
            </h1>
            <p className="mt-5 text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              We address every barrier that stands between a girl and her education — financial,
              health-related, and skills-based.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-24">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              data-testid={`section-program-${program.id}`}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-start ${
                i % 2 === 1 ? "md:grid-flow-dense" : ""
              }`}
            >
              <motion.div variants={fadeUp} className={i % 2 === 1 ? "md:col-start-2" : ""}>
                <div className={`w-14 h-14 ${program.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <program.icon size={28} className={program.iconColor} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">{program.title}</h2>
                <p className={`mt-2 text-sm font-semibold ${program.iconColor} border-l-2 ${program.accentColor} pl-3`}>
                  {program.tagline}
                </p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {program.stats.map((stat) => (
                    <div key={stat.label} className="bg-secondary rounded-xl p-4 text-center" data-testid={`stat-${program.id}-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-snug">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  {program.cta.external ? (
                    <a
                      href={program.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`button-cta-${program.id}`}
                      className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition-all shadow-sm"
                    >
                      <Heart size={16} />
                      {program.cta.label}
                    </a>
                  ) : (
                    <Link
                      href={program.cta.href}
                      data-testid={`button-cta-${program.id}`}
                      className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all shadow-sm"
                    >
                      {program.cta.label} <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className={i % 2 === 1 ? "md:col-start-1" : ""}>
                <div className="overflow-hidden rounded-2xl mb-6">
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
                  {program.description.split("\n\n").map((para, j) => (
                    <p key={j} className={`text-muted-foreground leading-relaxed text-[15px] ${j > 0 ? "mt-4" : ""}`}>
                      {para}
                    </p>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-20 bg-secondary">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Are you working towards girls&rsquo; education?
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Bahini Education Project is collaborating with nonprofits and creative partners
            to maximize impact on girls&rsquo; education in rural Nepal.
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
