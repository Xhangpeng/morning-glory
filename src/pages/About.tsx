/*
 * Morning Glory Secondary School — About Page
 * Revised as a production-level, image-led section that preserves the existing
 * Himalayan Heritage homepage flow while using the supplied school assets with
 * clear purpose: Our Story and Messages.
 */
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Compass,
  Eye,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { useReveal } from "@/hooks/useReveal";
import { useState } from "react";

const ASSETS = {
  bg1: "/assets-images/school-photo.jpg",
  bg2: "/assets-images/cover-+-gal-again.jpg",
  bg3: "/assets-images/cover-and-gal-more.jpg",
  bg4: "/assets-images/tour-+-can-be-cover-photo.jpg",
  cover: "/assets-images/school-photo.jpg",
  schoolHeads: "/assets-images/cover-+-gal-again.jpg",
  principal: "/assets-images/principal-sir.jpg",
  vicePrincipal: "/assets-images/keshab-bahadur-chand-chairman.jpg",
  administrator: "/assets-images/dev-raj-joshi-member.jpg",
  accountant: "/assets-images/parwati-lekhak-member.jpg",
  memberKhyam: "/assets-images/khyam-pd-regmi-member.jpg",
  memberMadan: "/assets-images/madan-singh-bohara-member.jpg",
  memberTrilok: "/assets-images/trilok-datta-tiwari-member.jpg",
  hotel: "/assets-images/hotel-management.png",
  computer: "/assets-images/computer-lab.jpeg",
  education: "/assets-images/education-faculty.png",
  law: "/assets-images/law-faculty.png",
  vision: "/assets-images/vision.png",
  mission: "/assets-images/mission.png",
  gallery1: "/assets-images/cover-+-gallery.jpg",
  gallery2: "/assets-images/gal12.jpg",
  gallery3: "/assets-images/gal8.jpg",
  gallery4: "/assets-images/gal10.jpg",
  gallery5: "/assets-images/gal7.jpg",
  gal13: "/assets-images/gal13.jpg",
  gal17: "/assets-images/gal2.jpg",
  gal22: "/assets-images/gal16.jpg",
  picnic: "/assets-images/tour-+.jpg",
  teacherPicnic: "/assets-images/gal4.jpg",
  boatingPicnic: "/assets-images/tour-+-can-be-cover-photo.jpg",
};

const STORY_STATS = [
  { value: "2062", suffix: " B.S.", label: "Founded" },
  { value: "PABSON", label: "Affiliated" },
  { value: "M-12", suffix: "", label: "Montessori to Grade 12" },
  { value: "Bheemdatt-18", label: "Janaki Tole, Kanchanpur" },
];

const OBJECTIVES = [
  {
    n: "01",
    Icon: ShieldCheck,
    title: "Build disciplined character",
    body: "Guide students through punctuality, respectful conduct, self-belief, and responsibility without losing warmth or dignity.",
  },
  {
    n: "02",
    Icon: BookOpen,
    title: "Strengthen academic foundations",
    body: "Deliver dependable teaching from Montessori through Grade 12, including focused senior streams.",
  },
  {
    n: "03",
    Icon: Compass,
    title: "Connect learning to practice",
    body: "Use projects, presentations, field exposure, sports, cultural activities, and lab-based work so knowledge becomes usable.",
  },
  {
    n: "04",
    Icon: HeartHandshake,
    title: "Care for every learner",
    body: "Maintain close teacher-student relationships so each student is noticed, guided, corrected, and encouraged.",
  },
];

const CAMPUS_MOMENTS = [
  { src: ASSETS.gallery1, label: "Award ceremony" },
  { src: ASSETS.gallery5, label: "Student art display" },
  { src: ASSETS.gal13, label: "Academic recognition" },
  { src: ASSETS.picnic, label: "Educational visit" },
  { src: ASSETS.teacherPicnic, label: "Teachers group" },
  { src: ASSETS.boatingPicnic, label: "Educational tour" },
  { src: ASSETS.gal22, label: "Trophy display" },
  { src: ASSETS.gal17, label: "Student speech" },
];

const PROGRAM_SNAPSHOTS = [
  { title: "Hotel Management", img: ASSETS.hotel, desc: "Practical hospitality exposure for service, kitchen, and front-office confidence." },
  { title: "Computer Science", img: ASSETS.computer, desc: "Digital literacy, coding logic, and project-minded learning in a lab environment." },
  { title: "Education", img: ASSETS.education, desc: "A teaching-focused stream for students drawn toward classrooms and community service." },
  { title: "Law Faculty", img: ASSETS.law, desc: "A distinguished pathway exploring constitutional concepts, human rights, and legal literacy." },
];

const LEADERSHIP_MESSAGES = [
  {
    id: "principal-message",
    name: "Mr. Chudamani Sharma",
    role: "Principal",
    img: ASSETS.principal,
    quote:
      "Welcome to Morning Glory Secondary School, where we strive to provide a congenial, child-friendly environment that recognises the unique qualities of each student and encourages the unity of knowledge. Our commitment to quality education ensures that every student is nurtured to become a responsible and civilized citizen, with a zeal for excellence.",
  },
  {
    id: "chairman-message",
    name: "Keshab Bahadur Chand",
    role: "Chairman",
    img: ASSETS.vicePrincipal,
    quote:
      "The school endeavors to equip its students to excel in academics, and to be savvy in the use of technology. We strive hard to create more interesting and meaningful learning experiences, through which our students will be able to discover interests, talents, and aptitudes, and discover one's own self.",
  },
];

const SUPPORT_TEAM = [
  { name: "Dev Raj Joshi", role: "Member", img: ASSETS.administrator },
  { name: "Parwati Lekhak", role: "Member", img: ASSETS.accountant },
  { name: "Khyam P.D. Regmi", role: "Member", img: ASSETS.memberKhyam },
  { name: "Madan Singh Bohara", role: "Member", img: ASSETS.memberMadan },
  { name: "Trilok Datta Tiwari", role: "Member", img: ASSETS.memberTrilok },
];

function AboutHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.bg3})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "scale(1.04)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(112deg, rgba(6,43,104,0.58) 0%, rgba(10,74,148,0.42) 42%, rgba(56,189,228,0.2) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.16] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          }}
        />
      </div>

      <div className="relative container pt-10 sm:pt-16 lg:pt-24 pb-14 sm:pb-20 lg:pb-28 min-h-[560px] sm:min-h-[620px] flex items-end">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-end w-full">
          <div className="col-span-12 lg:col-span-7 reveal">
            <div className="gold-rule mt-8" style={{ color: "var(--color-brass)" }}>
              Our Story · Messages
            </div>
            <h1 className="display-serif h-display mt-5" style={{ color: "var(--color-parchment)", letterSpacing: "-0.03em" }}>
              The story behind <span style={{ color: "var(--color-brass)", fontStyle: "italic" }}>Morning Glory</span> Academy.
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] sm:text-[17px] leading-relaxed" style={{ color: "rgba(232,248,255,0.86)" }}>
              A trusted Montessori to Grade 12 institution in Bheemdatt-18, Janaki Tole, Kanchanpur — shaped by community trust, practical learning, disciplined care, and the belief that students grow best when academics and character move together.
            </p>
            <div className="mt-8 flex flex-col min-[420px]:flex-row flex-wrap gap-3">
              <a
                href="#our-story"
                className="pill-btn inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[12.5px] font-semibold uppercase"
                style={{ background: "var(--color-brass)", color: "var(--color-forest-deep)", letterSpacing: "0.16em" }}
              >
                Our Story
                <ArrowRight size={16} />
              </a>
              <a
                href="#messages"
                className="ghost-btn inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[12.5px] font-semibold uppercase"
                style={{ background: "rgba(232,248,255,0.08)", color: "var(--color-parchment)", border: "1px solid rgba(232,248,255,0.55)", letterSpacing: "0.16em" }}
              >
                Messages
                <Quote size={16} />
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 reveal">
            <div className="grid grid-cols-6 gap-3 sm:gap-4 lg:translate-y-8">
              <div className="col-span-6 soft-frame group h-[230px] sm:h-[300px] lg:h-[340px] shadow-[0_36px_90px_-42px_rgba(0,0,0,0.7)]">
                <img src={ASSETS.schoolHeads} alt="Morning Glory Secondary School school heads" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="col-span-3 soft-frame group h-[160px] sm:h-[190px] lg:h-[220px] translate-y-3">
                <img src={ASSETS.gallery2} alt="Morning Glory Secondary School student activities" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="col-span-3 p-5 sm:p-6 flex flex-col justify-between h-[160px] sm:h-[190px] lg:h-[220px]"
                style={{ background: "var(--color-parchment)", border: "1px solid rgba(255,209,25,0.48)", borderRadius: 16 }}>
                <Award size={24} style={{ color: "var(--color-brass-deep)" }} />
                <div>
                  <div className="display-serif text-[26px] sm:text-[30px]" style={{ color: "var(--color-forest-deep)", lineHeight: 1 }}>2062 B.S.</div>
                  <p className="mt-2 text-[12.5px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
                    A community-rooted academic journey in Far-West Nepal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSubNav() {
  return (
    <section className="sticky top-[72px] z-30 hidden lg:block" style={{ background: "rgba(232,248,255,0.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--color-parchment-deep)" }}>
      <div className="container flex items-center justify-between py-3">
        <div className="text-[11px] uppercase tracking-[0.22em] font-semibold" style={{ color: "var(--color-brass-deep)" }}>
          About Morning Glory Secondary School
        </div>
        <nav className="flex items-center gap-2">
          <a href="#our-story" className="px-4 py-2 rounded-full text-[12px] uppercase tracking-[0.16em] font-semibold transition-colors" style={{ color: "var(--color-forest-deep)" }}>Our Story</a>
          <a href="#messages" className="px-4 py-2 rounded-full text-[12px] uppercase tracking-[0.16em] font-semibold transition-colors" style={{ color: "var(--color-forest-deep)" }}>Messages</a>
          <a href="#directory" className="px-4 py-2 rounded-full text-[12px] uppercase tracking-[0.16em] font-semibold transition-colors" style={{ color: "var(--color-forest-deep)" }}>Directory</a>
        </nav>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section id="our-story" className="py-24 lg:py-32 paper-texture" style={{ scrollMarginTop: 130 }}>
      <div className="container grid grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="col-span-12 lg:col-span-5 reveal">
          <div className="gold-rule">Our Story</div>
          <h2 className="display-serif mt-5 text-[36px] sm:text-[44px] lg:text-[56px]" style={{ color: "var(--color-forest-deep)", letterSpacing: "-0.025em" }}>
            Built from community trust, carried forward by students.
          </h2>
          <div className="mt-7 space-y-5 text-[15px] sm:text-[16px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
            <p>
              Morning Glory Secondary School was established in <strong style={{ color: "var(--color-forest-deep)" }}>2062 B.S.</strong> with a clear promise: to provide dependable education for families of Bheemdatt and the wider Kanchanpur region.
            </p>
            <p>
              The Academy is affiliated with <strong style={{ color: "var(--color-forest-deep)" }}>PABSON</strong> and offers learning from Montessori through Grade 12, including focused senior pathways in Hotel Management, Computer Science, Education, and Law Faculty. Each stream is designed to help students choose a direction with confidence and practical exposure.
            </p>
            <p>
              Our school culture combines classroom discipline with the warmth of a close community. Students learn through lectures, projects, presentations, activities, sports, picnics, and events that help them become capable, cooperative, and responsible young people.
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 reveal">
          <div className="grid grid-cols-7 gap-3 sm:gap-4">
            <div className="col-span-7 sm:col-span-4 soft-frame group h-[300px] sm:h-[500px]">
              <img src={ASSETS.cover} alt="Morning Glory Secondary School students and school life" className="w-full h-full object-cover img-zoom" />
            </div>
            <div className="col-span-7 sm:col-span-3 grid gap-3 sm:gap-4">
              <div className="soft-frame group h-[180px] sm:h-[240px]">
                <img src={ASSETS.gallery1} alt="Morning Glory Secondary School school community" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between min-h-[220px]" style={{ background: "var(--color-forest-deep)", color: "var(--color-parchment)", borderRadius: 16 }}>
                <Landmark size={26} style={{ color: "var(--color-brass)" }} />
                <div>
                  <div className="display-serif text-[30px]" style={{ color: "var(--color-parchment)" }}>Bheemdatt-18</div>
                  <p className="mt-3 text-[13.5px] leading-relaxed" style={{ color: "rgba(232,248,255,0.76)" }}>
                    Janaki Tole, Kanchanpur — a school home for learners across Sudurpashchim.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="py-12 lg:py-16" style={{ background: "var(--color-forest-deep)" }}>
      <div className="container grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
        {STORY_STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`reveal flex flex-col items-start ${index % 2 !== 0 ? 'min-[420px]:border-l min-[420px]:pl-5' : ''} lg:border-l-0 lg:pl-0 ${index !== 0 ? 'lg:border-l lg:pl-5' : ''}`}
            style={{ borderColor: "rgba(255,209,25,0.3)" }}
          >
            <div className="display-serif text-[34px] sm:text-[38px] lg:text-[50px] break-words" style={{ color: "var(--color-parchment)", lineHeight: 1, letterSpacing: "-0.02em" }}>
              {stat.value}{stat.suffix && <span style={{ color: "var(--color-brass)" }}>{stat.suffix}</span>}
            </div>
            <div className="mt-3 text-[11px] uppercase" style={{ color: "var(--color-brass)", letterSpacing: "0.22em", fontWeight: 600 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section className="py-24 lg:py-32" style={{ background: "var(--color-parchment-deep)" }}>
      <div className="container">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-16 items-end">
          <div className="col-span-12 lg:col-span-6 reveal">
            <div className="gold-rule">Direction</div>
            <h2 className="display-serif mt-5 text-[36px] sm:text-[44px] lg:text-[56px]" style={{ color: "var(--color-forest-deep)", letterSpacing: "-0.025em" }}>
              Vision and mission with a practical heart.
            </h2>
          </div>
          <p className="col-span-12 lg:col-span-5 lg:col-start-8 reveal text-[15px] sm:text-[16px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
            Our direction is shaped by what we see in daily life: students learning, teachers guiding, and activities creating confidence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <article className="editorial-card overflow-hidden reveal">
            <div className="h-[240px] sm:h-[310px] overflow-hidden">
              <img src={ASSETS.vision} alt="Morning Glory Secondary School vision" className="w-full h-full object-cover img-zoom" />
            </div>
            <div className="p-7 sm:p-9">
              <Eye size={28} style={{ color: "var(--color-brass-deep)" }} />
              <h3 className="display-serif text-[30px] sm:text-[36px] mt-5" style={{ color: "var(--color-forest-deep)" }}>Vision</h3>
              <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
                To develop confident, capable, and responsible learners who can pursue higher education, serve society, and lead with integrity in a changing world.
              </p>
            </div>
          </article>

          <article className="editorial-card overflow-hidden reveal" style={{ transitionDelay: "80ms" }}>
            <div className="h-[240px] sm:h-[310px] overflow-hidden">
              <img src={ASSETS.mission} alt="Morning Glory Secondary School mission" className="w-full h-full object-cover img-zoom" />
            </div>
            <div className="p-7 sm:p-9">
              <Target size={28} style={{ color: "var(--color-brass-deep)" }} />
              <h3 className="display-serif text-[30px] sm:text-[36px] mt-5" style={{ color: "var(--color-forest-deep)" }}>Mission</h3>
              <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
                To provide quality, student-centered education through dedicated teaching, practical activities, moral guidance, and a supportive partnership among school, students, and guardians.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Objectives() {
  return (
    <section className="py-24 lg:py-32 paper-texture">
      <div className="container">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-16">
          <div className="col-span-12 lg:col-span-5 reveal">
            <div className="gold-rule">What guides us</div>
            <h2 className="display-serif mt-5 text-[36px] sm:text-[44px] lg:text-[52px]" style={{ color: "var(--color-forest-deep)" }}>
              Objectives that shape both study and school life.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 reveal">
            <p className="text-[16px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
              These goals connect the Academy's academic work with the everyday culture visible across the campus: discipline, practical learning, mentorship, activity, and community.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {OBJECTIVES.map(({ n, Icon, title, body }, index) => (
            <article key={title} className="editorial-card p-6 sm:p-7 reveal group" style={{ transitionDelay: `${index * 65}ms` }}>
              <div className="flex items-start justify-between gap-4">
                <div className="display-serif text-[44px] leading-none" style={{ color: "rgba(255,209,25,0.48)" }}>{n}</div>
                <div className="inline-flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]" style={{ width: 48, height: 48, background: "var(--color-parchment)", border: "1px solid var(--color-brass)", borderRadius: 14, color: "var(--color-forest-deep)" }}>
                  <Icon size={22} />
                </div>
              </div>
              <h3 className="display-serif text-[23px] mt-6" style={{ color: "var(--color-forest-deep)" }}>{title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramAndCampusLife() {
  return (
    <section className="py-24 lg:py-32" style={{ background: "#fff" }}>
      <div className="container">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center mb-14 lg:mb-18">
          <div className="col-span-12 lg:col-span-5 reveal">
            <div className="gold-rule">Learning Pathways</div>
            <h2 className="display-serif mt-5 text-[36px] sm:text-[44px] lg:text-[52px]" style={{ color: "var(--color-forest-deep)" }}>
              Streams and experiences placed in the same school journey.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7 reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROGRAM_SNAPSHOTS.map((item) => (
              <article key={item.title} className="overflow-hidden group" style={{ borderRadius: 16, border: "1px solid var(--color-parchment-deep)", background: "var(--color-parchment)" }}>
                <div className="h-[170px] overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(232,248,255,0.96), rgba(56,189,228,0.3))" }}>
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain img-zoom" />
                </div>
                <div className="p-5">
                  <h3 className="display-serif text-[22px]" style={{ color: "var(--color-forest-deep)" }}>{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden p-4 sm:p-5 lg:p-6" style={{ background: "linear-gradient(135deg, rgba(232,248,255,0.92), rgba(56,189,228,0.28))", border: "1px solid rgba(56,189,228,0.36)", borderRadius: 24 }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {CAMPUS_MOMENTS.map((moment, index) => (
              <figure
                key={moment.src}
                className={`relative overflow-hidden group ${index === 0 ? "col-span-2 row-span-2 min-h-[320px]" : "min-h-[150px] sm:min-h-[190px]"}`}
                style={{ borderRadius: 16, border: "1px solid rgba(255,209,25,0.34)" }}
              >
                <img src={moment.src} alt={moment.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover img-zoom" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(232,248,255,0.04) 0%, rgba(56,189,228,0.28) 60%, rgba(6,43,104,0.34) 100%)" }} />
                <figcaption className="absolute left-4 bottom-4 right-4 text-[11px] uppercase tracking-[0.18em] font-semibold" style={{ color: "#fff" }}>
                  {moment.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Messages() {
  return (
    <section id="messages" className="py-24 lg:py-32" style={{ background: "var(--color-forest-deep)", color: "var(--color-parchment)", scrollMarginTop: 130 }}>
      <div className="container">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16">
          <div className="col-span-12 lg:col-span-7 reveal">
            <div className="gold-rule" style={{ color: "var(--color-brass)" }}>Messages</div>
            <h2 className="display-serif mt-5 text-[36px] sm:text-[44px] lg:text-[56px]" style={{ color: "var(--color-parchment)", letterSpacing: "-0.025em" }}>
              Guidance from the people who lead the Academy.
            </h2>
          </div>
          <p className="col-span-12 lg:col-span-5 reveal text-[15px] sm:text-[16px] leading-relaxed" style={{ color: "rgba(232,248,255,0.76)" }}>
            Messages from our leadership team reflect the values and commitment that drive Morning Glory Secondary School forward every day.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {LEADERSHIP_MESSAGES.map((leader, index) => (
            <article id={leader.id} key={leader.id} className="reveal group" style={{ transitionDelay: `${index * 80}ms` }}>
              <div className="grid md:grid-cols-[0.86fr_1fr] h-full overflow-hidden" style={{ background: "rgba(232,248,255,0.97)", borderRadius: 20, border: "1px solid rgba(255,209,25,0.36)" }}>
                <div className="relative min-h-[320px] md:min-h-full overflow-hidden">
                  <img src={leader.img} alt={`${leader.name}, ${leader.role}`} className="absolute inset-0 w-full h-full object-cover img-zoom" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(232,248,255,0.02) 0%, rgba(56,189,228,0.18) 100%)" }} />
                </div>
                <div className="p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <Quote size={28} style={{ color: "var(--color-brass-deep)" }} />
                    <p className="mt-5 text-[15px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
                      "{leader.quote}"
                    </p>
                  </div>
                  <div className="mt-8 pt-6" style={{ borderTop: "1px solid var(--color-parchment-deep)" }}>
                    <h3 className="display-serif text-[28px]" style={{ color: "var(--color-forest-deep)" }}>{leader.name}</h3>
                    <p className="mt-1 text-[12px] uppercase tracking-[0.16em]" style={{ color: "var(--color-brass-deep)" }}>{leader.role}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-8 mt-8 lg:mt-10 items-stretch">
          <div className="col-span-12 lg:col-span-7 reveal soft-frame group min-h-[280px] lg:min-h-[360px]">
            <img src={ASSETS.schoolHeads} alt="Morning Glory Secondary School leadership team" className="w-full h-full object-cover img-zoom" />
          </div>
          <div className="col-span-12 lg:col-span-5 reveal grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {SUPPORT_TEAM.map((member) => (
              <article key={member.name} className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] overflow-hidden" style={{ background: "rgba(232,248,255,0.97)", borderRadius: 18, border: "1px solid rgba(255,209,25,0.32)" }}>
                <div className="relative min-h-[150px] overflow-hidden">
                  <img src={member.img} alt={`${member.name}, ${member.role}`} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="p-5 flex flex-col justify-center">
                  <h3 className="display-serif text-[24px]" style={{ color: "var(--color-forest-deep)" }}>{member.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--color-brass-deep)" }}>{member.role}</p>
                  <p className="mt-3 text-[13px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
                    Supporting the systems of care, coordination, and service behind every classroom.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const BOARD_MEMBERS = [
  { name: "Mr. Keshab Bahadur Chand", role: "Chairman" },
  { name: "Mr. Baldev Bhatt", role: "Member Secretary" },
  { name: "Trilok Datta Tiwari", role: "Member" },
  { name: "Mr. Khyam Pd. Regmi", role: "Member" },
  { name: "Mr. Madan Singh Bohara", role: "Member" },
  { name: "Mrs. Parwati Lekhak", role: "Member" },
  { name: "Mr. Dev Raj Joshi", role: "Member" },
];

const TEACHERS_PLUS_2 = [
  { name: "Mr. Chudamani Sharma", subject: "Mathematics" },
  { name: "Keshav Thapa", subject: "Accounts" },
  { name: "Lalit Kishor Bhatt", subject: "Accounts" },
  { name: "Sarita Chatauth", subject: "Biology" },
  { name: "Chhatra Kunwar", subject: "Biology" },
  { name: "Madan Singh Bohara", subject: "Biology" },
  { name: "Yagya Raj Joshi", subject: "Biology" },
  { name: "Sunil Thakur", subject: "Chemistry & Science" },
  { name: "Aatmaram Bhatt", subject: "Chemistry" },
  { name: "Pankaj Joshi", subject: "Computer Science" },
  { name: "Rajesh Datt Bhatt", subject: "Computer Science" },
  { name: "Baldev Bhatt", subject: "Economics" },
  { name: "Prithvi Raj Bhatt", subject: "English" },
  { name: "Parwati Lekhak", subject: "English" },
  { name: "Shankar Pujara", subject: "English" },
  { name: "Prithivi Raj Bhatta", subject: "English" },
  { name: "Harsh Bahadur Chand", subject: "Mathematics" },
  { name: "Madan Bahadur Chand", subject: "Mathematics" },
  { name: "Khyam Regmi", subject: "Nepali" },
  { name: "Bir Bahadur Rokaya", subject: "Physics" },
  { name: "Prakash Narayan Shah", subject: "Physics" },
  { name: "Tirtha Raj Paneru", subject: "Physics" },
  { name: "Dev Raj Joshi", subject: "Social Studies" },
  { name: "Chandani Chand", subject: "Social Studies" },
  { name: "Bhagrathi Ayer", subject: "Social Studies" },
];

const TEACHERS_BASIC_SEC = [
  { name: "Parwati Lekhak Ojha", subject: "English", level: "Secondary Level (9 & 10)" },
  { name: "Puja Giri", subject: "Health", level: "Secondary Level (9 & 10)" },
  { name: "Chakra Chand", subject: "Mathematics", level: "Secondary Level (9 & 10)" },
  { name: "Sunil Thakur", subject: "Science", level: "Secondary Level (9 & 10)" },
  { name: "Laxmi Mahara", subject: "Nepali", level: "Secondary Level (9 & 10)" },
  { name: "Man singh Sutar", subject: "English", level: "Basic Level (1 to 8)" },
  { name: "Pankaj Joshi", subject: "Computer", level: "Basic Level (1 to 8)" },
  { name: "Chandani Chand", subject: "Social Studies", level: "Basic Level (1 to 8)" },
  { name: "Narma Kumari Joshi", subject: "Nepali", level: "Basic Level (1 to 8)" },
  { name: "Naveen Giri", subject: "Science", level: "Basic Level (1 to 8)" },
  { name: "Debaki Bhatta", subject: "English", level: "Elementary (Nursery to UKG)" },
  { name: "Sita Ghimire", subject: "Grade Teacher", level: "Elementary (Nursery to UKG)" },
  { name: "Bina Dhami", subject: "Mathematics", level: "Elementary (Nursery to UKG)" },
  { name: "Maya Bist", subject: "Nepali", level: "Elementary (Nursery to UKG)" },
];

const NON_TEACHING_STAFF = [
  { name: "Kaushila Tiwari Pandey", role: "Librarian" },
  { name: "Nirga Bahadur Shah", role: "Administration" },
  { name: "Puja Bhatt", role: "Accounts" },
  { name: "Dwij Raj Bhatt", role: "Messenger" },
  { name: "Kusum Bhat", role: "Peon" },
  { name: "Nirmala Dhami", role: "Child Caretaker" },
  { name: "Chakra Bahadur Singh", role: "Security Guard" },
  { name: "Man Bahadur Kunwar", role: "Driver" },
  { name: "Basanti Singh", role: "Bus Helper" },
  { name: "Sarita Joshi", role: "Bus Helper" },
  { name: "Dammar Singh Kunwar", role: "Driver" },
  { name: "Pappu Balmiki", role: "Cleaner" },
];

function StaffDirectory() {
  const [activeTab, setActiveTab] = useState<"board" | "plus2" | "basic_sec" | "support">("board");

  const tabs = [
    { id: "board", label: "Board of Directors" },
    { id: "plus2", label: "Teaching Staff (11 & 12)" },
    { id: "basic_sec", label: "Basic & Secondary" },
    { id: "support", label: "Non-Teaching & Support" },
  ];

  return (
    <section id="directory" className="py-24 lg:py-28" style={{ background: "rgba(255,209,25,0.06)", scrollMarginTop: 120 }}>
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-12 reveal">
          <div className="gold-rule mx-auto flex justify-center">Academic & Non-Teaching Team</div>
          <h2 className="display-serif mt-5 text-[32px] sm:text-[40px]" style={{ color: "var(--color-forest-deep)", letterSpacing: "-0.025em" }}>
            Our Dedicated Faculty & Staff
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
            Explore the experienced board members, high-calibre educators, and supportive team standing together behind Morning Glory Secondary School's standard of academic care.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="px-5 py-2.5 rounded-full text-[12.5px] font-semibold uppercase tracking-wider transition-all duration-300 pointer-events-auto cursor-pointer"
              style={{
                background: activeTab === tab.id ? "var(--color-forest-deep)" : "rgba(232,248,255,0.5)",
                color: activeTab === tab.id ? "var(--color-parchment)" : "var(--color-ink-soft)",
                border: activeTab === tab.id ? "1px solid var(--color-forest-deep)" : "1px solid rgba(255,209,25,0.25)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards Content */}
        <div className="reveal">
          {activeTab === "board" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {BOARD_MEMBERS.map((m, idx) => (
                <div
                  key={idx}
                  className="p-6 transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: "var(--color-parchment)",
                    border: "1px solid rgba(255,209,25,0.35)",
                    borderRadius: 16,
                  }}
                >
                  <div className="text-[12px] font-semibold uppercase tracking-widest text-[#9d7d3c] mb-2">
                    {m.role}
                  </div>
                  <h3 className="display-serif text-[18px] font-medium" style={{ color: "var(--color-forest-deep)" }}>
                    {m.name}
                  </h3>
                  <p className="text-[13px] mt-2 text-gray-500">Board Representative</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "plus2" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {TEACHERS_PLUS_2.map((t, idx) => (
                <div
                  key={idx}
                  className="p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-md"
                  style={{
                    background: "var(--color-parchment)",
                    border: t.name === "Mr. Chudamani Sharma" ? "1px solid rgba(255,209,25,0.8)" : "1px solid rgba(255,209,25,0.22)",
                    borderRadius: 14,
                  }}
                >
                  <div>
                    <h3 className="text-[15px] font-semibold" style={{ color: "var(--color-forest-deep)" }}>
                      {t.name}
                    </h3>
                    <p className="text-[12.5px] mt-1 text-gray-500">{t.subject} Faculty</p>
                  </div>
                  {t.name === "Mr. Chudamani Sharma" && (
                    <div className="inline-block self-start mt-3 text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                      Principal
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "basic_sec" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {TEACHERS_BASIC_SEC.map((t, idx) => (
                <div
                  key={idx}
                  className="p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-md"
                  style={{
                    background: "var(--color-parchment)",
                    border: "1px solid rgba(255,209,25,0.22)",
                    borderRadius: 14,
                  }}
                >
                  <div>
                    <div className="text-[9.5px] font-bold uppercase tracking-widest text-[#9d7d3c] mb-1">
                      {t.level}
                    </div>
                    <h3 className="text-[14.5px] font-semibold" style={{ color: "var(--color-forest-deep)" }}>
                      {t.name}
                    </h3>
                  </div>
                  <p className="text-[12px] mt-2 text-gray-500">{t.subject} Specialist</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "support" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {NON_TEACHING_STAFF.map((s, idx) => (
                <div
                  key={idx}
                  className="p-5 transition-all duration-300 hover:shadow-md"
                  style={{
                    background: "var(--color-parchment)",
                    border: s.role === "Administration" || s.role === "Accounts" ? "1px solid rgba(255,209,25,0.45)" : "1px solid rgba(255,209,25,0.18)",
                    borderRadius: 14,
                  }}
                >
                  <div className="text-[11px] font-medium tracking-wide text-gray-400 uppercase mb-1">{s.role}</div>
                  <h3 className="text-[15.5px] font-semibold" style={{ color: "var(--color-forest-deep)" }}>
                    {s.name}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function CampusEnvironment() {
  const points = [
    { Icon: Building2, text: "Classrooms and academic spaces arranged for focused teaching and discussion." },
    { Icon: Trophy, text: "Sports, recreation, and activities that build discipline and teamwork." },
    { Icon: Users, text: "A close mentorship culture among students, teachers, staff, and guardians." },
    { Icon: Sparkles, text: "Events, picnics, presentations, and cultural programs that shape confidence." },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.bg4})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(115deg, rgba(6,43,104,0.52) 0%, rgba(10,74,148,0.38) 58%, rgba(56,189,228,0.24) 100%)" }} />
      <div className="relative container py-24 lg:py-32">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="col-span-12 lg:col-span-6 reveal">
            <div className="gold-rule" style={{ color: "var(--color-brass)" }}>Campus Environment</div>
            <h2 className="display-serif mt-5 text-[36px] sm:text-[44px] lg:text-[56px]" style={{ color: "var(--color-parchment)", letterSpacing: "-0.025em" }}>
              A living campus, not just a building.
            </h2>
            <p className="mt-7 text-[16px] leading-relaxed max-w-xl" style={{ color: "rgba(232,248,255,0.82)" }}>
              The Academy's identity is visible in the way students gather, participate, compete, celebrate, and learn together.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-6 reveal grid sm:grid-cols-2 gap-4">
            {points.map(({ Icon, text }) => (
              <div key={text} className="p-5 sm:p-6" style={{ background: "rgba(232,248,255,0.94)", borderRadius: 16, border: "1px solid rgba(255,209,25,0.38)" }}>
                <Icon size={23} style={{ color: "var(--color-brass-deep)" }} />
                <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section className="py-20 lg:py-24" style={{ background: "#fff" }}>
      <div className="container reveal">
        <div className="relative overflow-hidden p-8 sm:p-10 lg:p-12" style={{ background: "var(--color-parchment)", border: "1px solid var(--color-parchment-deep)", borderRadius: 22 }}>
          <div className="absolute right-0 top-0 w-56 h-56 rounded-full blur-3xl opacity-20" style={{ background: "var(--color-brass)" }} />
          <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="gold-rule">Morning Glory Secondary School</div>
              <h2 className="display-serif text-[32px] sm:text-[40px] lg:text-[50px] mt-5" style={{ color: "var(--color-forest-deep)", letterSpacing: "-0.025em" }}>
                Begin a confident academic journey in Bheemdatt-Kanchanpur.
              </h2>
              <div className="mt-5 flex flex-wrap gap-3 text-[13px]" style={{ color: "var(--color-ink-soft)" }}>
                <span className="inline-flex items-center gap-2"><Landmark size={15} style={{ color: "var(--color-brass-deep)" }} /> Bheemdatt-18, Janaki Tole</span>
                <span className="inline-flex items-center gap-2"><Award size={15} style={{ color: "var(--color-brass-deep)" }} /> PABSON Affiliated</span>
                <span className="inline-flex items-center gap-2"><GraduationCap size={15} style={{ color: "var(--color-brass-deep)" }} /> Montessori to Grade 12</span>
              </div>
            </div>
            <a
              href="/apply"
              className="pill-btn inline-flex items-center justify-center gap-3 px-7 py-4 text-[12.5px] font-semibold uppercase w-full sm:w-auto"
              style={{ background: "var(--color-brass)", color: "var(--color-forest-deep)", letterSpacing: "0.16em" }}
            >
              Admission Inquiry
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  useReveal();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--color-parchment)" }}>
      <SiteHeader />
      <main className="flex-1">
        <AboutHero />
        <AboutSubNav />
        <OurStory />
        <StatsStrip />
        <VisionMission />
        <Objectives />
        <ProgramAndCampusLife />
        <Messages />
        <StaffDirectory />
        <CampusEnvironment />
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
