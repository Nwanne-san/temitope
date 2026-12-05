"use client";
import { motion } from "framer-motion";

type Project = {
  title: string;
  role: string;
  organization: string;
  year: string;
  location: string;
};

const projects: Project[] = [
  {
    title: "Instructor",
    role: "Teaching Branding & Marketing at one of Abuja's most influential brand communications and advertising academies.",
    organization: "O2 Academy",
    year: "2025",
    location: "Abuja, Nigeria",
  },
  {
    title: "Branding & Communications Strategist",
    role: "Created and executed the branding and communications strategy for PerformX Summit — the Akin Akinpelu Conference, themed “Building Bold, Executing Smart, Performing Smart.”",
    organization: "PerformX Summit",
    year: "2025",
    location: "Lagos, Nigeria",
  },
  {
    title: "Branding & Communications Strategist",
    role: "Created and implemented the branding and communications strategy for the Upgrade Marketing Conference 2025, themed “Marketing is not a Department.”",
    organization: "Yantic Business Academy",
    year: "2025",
    location: "Lagos, Nigeria",
  },
  {
    title: "Community Director",
    role: "Mentoring around 700 young people across three universities — Babcock University, University of Ibadan and Obafemi Awolowo University, Ife — in leadership, faith and entrepreneurship.",
    organization: "Dream Center Trybe",
    year: "2025",
    location: "Nigeria",
  },
  {
    title: "Branding & Communications Strategist",
    role: "Created and executed the branding and communications strategy for the 24th edition of the NECCI PR Roundtable, themed “Women in Technology: Breaking Barriers.”",
    organization: "NECCI PR Roundtable",
    year: "2024",
    location: "Lagos, Nigeria",
  },
  {
    title: "Training Facilitator",
    role: "Trained over 2,000 people in 22 states across Nigeria in six weeks on digital marketing and advertising.",
    organization: "American Spaces Nigeria",
    year: "2023",
    location: "Nigeria",
  },
];

function RecentProjects() {
  return (
    <section
      id="projects"
      className="container mx-auto px-4 lg:px-10 py-20 md:py-24 scroll-mt-24"
    >
      <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">
        <motion.div
          className="lg:sticky lg:top-24 self-start"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
            Selected work
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            Some of my projects.
          </h2>
          <p className="mt-6 font-sans text-sm text-secondary-2 leading-relaxed max-w-sm">
            Brand strategy, communications and training across public, private and
            academic rooms &mdash; from Abuja to across Africa.
          </p>
        </motion.div>

        <motion.ol
          className="flex flex-col divide-y divide-secondary/15 border-t border-secondary/15"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {projects.map((p, index) => (
            <motion.li
              key={`${p.organization}-${index}`}
              className="group grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] gap-x-5 sm:gap-x-8 gap-y-3 py-7 sm:py-8"
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <span className="font-serif text-primary text-lg leading-none pt-1 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="font-serif font-semibold text-secondary text-lg sm:text-xl leading-snug mb-1">
                  {p.title}
                </h3>
                <p className="font-sans text-secondary text-sm font-medium mb-2">
                  {p.organization}
                </p>
                <p className="font-sans text-secondary-2 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
                  {p.role}
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 flex sm:flex-col items-start sm:items-end gap-x-6 gap-y-1 sm:text-right text-[11px] uppercase tracking-[0.18em] font-sans text-secondary-2 pt-1">
                <span>{p.location}</span>
                <span className="text-secondary">{p.year}</span>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

export default RecentProjects;
