import { useEffect, useState } from "react";

const work = [
  {
    image: "/src/assets/papayalogo.png",
    title: "PapayaFresh",
    fit: "contain",
    description:
      "Machine Learning application built for predicting the shelf life of papayas based on various factors such as ripeness, storage conditions, and handling practices.",
    tags: ["Machine Learning", "Data Science", "Flutter"],
  },
  {
    image: "/src/assets/student.jpg",
    title: "Basic Student Profile System",
    description:
      "A student profile system built using Java, allowing students to create and manage their profiles, including personal information, academic records, and extracurricular activities.",
    tags: ["Java", "CRUD", "Profiling", "MySQL"],
  },
  {
    image: "/src/assets/food.jpg",
    title: "Atlas - Food delivery reimagined",
    description:
      "Online Restaurant Food Delivery System built using PHP and MySQL, allowing users to browse restaurant menus, place orders, and manage deliveries efficiently.",
    tags: ["E-commerce", "Motion", "PHP", "MySQL"],
  },
  {
    image: "/src/assets/facerecog.jpg",
    title: "Face Recognition Attendance System",
    description:
      "A facial recognition attendance system built using Python and OpenCV, enabling automated attendance tracking by recognizing and verifying individuals based on their facial features.",
    tags: ["Python", "Computer Vision", "MySQL"],
  },
  {
    image: "/src/assets/pwd.jpg",
    title: "PWD Tulong",
    description:
      "An application designed to assist Persons with Disabilities (PWDs) in accessing various services and resources, providing a user-friendly interface and features tailored to their needs.",
    tags: ["Accessibility", "Mobile App", "Flutter"],
  },
  {
    image: "/src/assets/wela.jpg",
    title: "WELA - Livro Web/Mobile Applications",
    description:
      "Designed various web and mobile applications in Figma for WELA, such as CHURN School Manager, SPRINT Cycle, Design System, and more. These applications were built to streamline operations, enhance user experience, and provide efficient solutions for the company's needs.",
    tags: ["Branding", "E-commerce"],
  },
];


export function Work() {
  const [selected, setSelected] = useState<(typeof work)[number] | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <section id="work" className="px-6 py-32">
        <div className="mx-auto max-w-[1100px]">
          <div className="reveal mb-16 flex flex-col items-center text-center">
            <span className="section-label">02 — Work</span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Selected Work
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {work.map((p, i) => (
              <article
                key={p.title}
                role="button"
                tabIndex={0}
                onClick={() => setSelected(p)}
                onKeyDown={(e) => e.key === "Enter" && setSelected(p)}
                className="reveal group relative flex cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-border-bright"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface-elevated">
                  <img
                    src={p.image}
                    alt={p.title}
                    className={`absolute inset-0 h-full w-full ${p.fit === "contain" ? "object-contain p-6" : "object-cover"}`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-chrome/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                    aria-hidden
                  />
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-6">
                  <h3 className="text-base font-light tracking-tight text-foreground transition-colors duration-300 group-hover:text-chrome sm:text-lg">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs font-light leading-relaxed text-muted-foreground line-clamp-4 sm:text-sm">
                    {p.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border px-2 py-0.5 text-[8px] uppercase tracking-[0.1em] text-muted-foreground sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.15em]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-surface"
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-black/60 text-foreground transition-colors hover:border-border-bright"
            >
              ✕
            </button>

            <div className="relative aspect-[16/9] w-full bg-surface-elevated">
              <img
                src={selected.image}
                alt={selected.title}
                className={`absolute inset-0 h-full w-full ${selected.fit === "contain" ? "object-contain p-8" : "object-cover"}`}
              />
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {selected.title}
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
                {selected.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
