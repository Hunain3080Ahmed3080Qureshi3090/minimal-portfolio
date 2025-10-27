"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { User, UserRound } from "lucide-react"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("")
  const sectionsRef = useRef<(HTMLElement | null)[]>([])
  const marqueeRef = useRef<HTMLDivElement>(null)

  // Toggle dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  // Intersection Observer to highlight active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" }
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  // Marquee animation (kept JS approach you had)
  useEffect(() => {
    const marqueeElement = marqueeRef.current
    if (!marqueeElement) return

    const marqueeContent = marqueeElement.children[0] as HTMLElement
    if (!marqueeContent) return

    let animationFrameId: number
    let startTime: number | null = null
    const duration = 20000
    const contentWidth = marqueeContent.scrollWidth / 2

    const animateMarquee = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = (elapsed % duration) / duration
      const translateX = -progress * contentWidth
      marqueeContent.style.transform = `translateX(${translateX}px)`
      animationFrameId = requestAnimationFrame(animateMarquee)
    }

    animationFrameId = requestAnimationFrame(animateMarquee)

    return () => cancelAnimationFrame(animationFrameId)
  }, [])

  const toggleTheme = () => setIsDark(!isDark)

  const skillLogos = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  ]

  // NOTE: keep these IDs in sync with section `id` attributes below
  const sectionIds = ["intro", "about", "work", "testimonials", "connect"]

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {/* Navigation Dots */}
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {sectionIds.map((section) => (
            <button
              key={section}
              onClick={() =>
                document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })
              }
              className={`w-2 h-8 rounded-full transition-all duration-500 ${
                activeSection === section
                  ? "bg-foreground"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Navigate to ${section}`}
            />
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        {/* Intro Section */}
        <header
          id="intro"
          ref={(el) => (sectionsRef.current[0] = el)}
          className="min-h-screen flex flex-col justify-center opacity-0"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            {/* Left Content */}
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">
                  Hi 👋, I&apos;m
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  HUNAIN
                  <br />
                  <span className="text-muted-foreground">AHMED</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Frontend Developer crafting digital experiences at the intersection of
                  <span className="text-foreground"> design</span>,
                  <span className="text-foreground"> technology</span>, and
                  <span className="text-foreground"> user experience</span>.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Available for work
                  </div>
                  <div>Pakistan</div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">CURRENTLY</div>
                <div className="space-y-2">
                  <div className="text-foreground font-semibold">
                    Bachelor&apos;s in Computer Science
                  </div>
                  <div className="text-muted-foreground">
                    <a
                      href="https://www.uokajk.edu.pk/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @ University of Kotli, AJK
                    </a>
                  </div>
                  <div className="text-xs text-muted-foreground">2022 — Present</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">LANGUAGES</div>
                <div className="flex flex-wrap gap-2">
                  {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">TOOLS</div>
                <div className="flex flex-wrap gap-2">
                  {["VS Code", "Git", "GitHub", "Figma", "Vercel", "Postman"].map(
                    (tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                      >
                        {tool}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Skill Logos Marquee */}
          <div className="overflow-hidden mt-12" ref={marqueeRef}>
            <div className="flex w-max">
              {[...skillLogos, ...skillLogos].map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Skill ${index}`}
                  className="h-12 sm:h-16 w-auto mx-6 flex-shrink-0"
                />
              ))}
            </div>
          </div>
        </header>

        {/* About Section */}
        <section
          id="about"
          ref={(el) => (sectionsRef.current[1] = el)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">About Me</h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed max-w-3xl">
              <p>
                I&apos;m Hunain Ahmed, a passionate{" "}
                <span className="text-foreground">Frontend Developer</span> who loves
                building smooth, elegant, and efficient web interfaces. My focus is to
                transform creative ideas into engaging digital experiences.
              </p>
              <p>
                I work mainly with <span className="text-foreground">React</span>,{" "}
                <span className="text-foreground">Next.js</span>, and{" "}
                <span className="text-foreground">Tailwind CSS</span>, while exploring
                modern frameworks and design systems. My passion lies in crafting
                interfaces that connect aesthetics with usability.
              </p>
              <p>
                Beyond development, I enjoy learning about design, UI motion, and new
                technologies that make web experiences more human-centered and delightful.
              </p>
            </div>
          </div>
        </section>

        {/* Recent Projects Section (ID is "work" to match nav dots) */}
        <section
          id="work"
          ref={(el) => (sectionsRef.current[2] = el)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Recent Projects</h2>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "01",
                  title: "E-Commerce Website",
                  description:
                    "An online store with product pages, cart, and checkout features.",
                  tech: ["WordPress", "WooCommerce"],
                },
                {
                  year: "02",
                  title: "Portfolio Website",
                  description:
                    "A personal website to showcase my work and skills with smooth animations.",
                  tech: ["React", "Next.js", "Tailwind CSS"],
                },
                {
                  year: "03",
                  title: "Fitness Dashboard",
                  description:
                    "A fitness tracker with charts and login to save workout progress.",
                  tech: ["React", "Firebase", "Next.js"],
                },
                {
                  year: "04",
                  title: "Task Manager App",
                  description:
                    "A simple to-do app to add, edit, and organize daily tasks.",
                  tech: ["React", "Tailwind CSS"],
                },
              ].map((project, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
                >
                  <div className="lg:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                      {project.year}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{project.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">
                      {project.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs text-muted-foreground rounded group-hover:border-muted-foreground/50 transition-colors duration-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          ref={(el) => (sectionsRef.current[3] = el)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Testimonials</h2>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  name: "Haseeb Farooq",
                  gender: "male",
                  testimonial:
                    "Hunain built our e-commerce website from scratch. The design is modern, responsive, and our customers love it.",
                },
                {
                  name: "Rubab Abdul",
                  gender: "female",
                  testimonial:
                    "Hunain redesigned my CV beautifully. It looks professional and helped me get interview calls quickly.",
                },
                {
                  name: "Sara Malik",
                  gender: "female",
                  testimonial:
                    "My portfolio website now looks sleek and professional. Hunain translated my ideas into code perfectly.",
                },
              ].map((testi, index) => (
                <div
                  key={index}
                  className="group flex flex-col sm:flex-row items-start gap-6 p-6 sm:p-8 border border-border/50 hover:border-border transition-all duration-500 bg-muted/5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1"
                >
                  {/* Profile Placeholder */}
                  <div className="flex-shrink-0 flex justify-center items-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-muted/30 border border-border/40 shadow-inner">
                    {testi.gender === "male" ? (
                      <User className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
                    ) : (
                      <UserRound className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
                    )}
                  </div>

                  {/* Testimonial Text */}
                  <div className="flex-1 space-y-2">
                    <h3 className="text-lg sm:text-xl font-medium">{testi.name}</h3>
                    <p className="text-muted-foreground leading-relaxed italic text-base sm:text-lg">
                      "{testi.testimonial}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Connect Section */}
        <section
          id="connect"
          ref={(el) => (sectionsRef.current[4] = el)}
          className="py-20 sm:py-32 opacity-0"
        >
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">Let&apos;s Connect</h2>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Always interested in new opportunities, collaborations, and conversations
                about technology and design.
              </p>
              <Link
                href="mailto:hunainahmed3080@gmail.com"
                className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
              >
                <span className="text-base sm:text-lg">hunainahmed3080@gmail.com</span>
              </Link>
            </div>
            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">ELSEWHERE</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "GitHub", handle: "@HunainAhmed", url: "https://github.com/Hunain3080Ahmed3080Qureshi3090" },
                  { name: "LinkedIn", handle: "@HunainAhmed", url: "https://www.linkedin.com/in/hunain-ahmed-a2b59b2a1/" },
                  { name: "Twitter", handle: "@HunainAhmed", url: "https://x.com/HunainThoughts" },
                  { name: "Instagram", handle: "@HunainAhmed", url: "https://www.instagram.com/hu.nain_ahmed/" },
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                        {social.name}
                      </div>
                      <div className="text-sm text-muted-foreground">{social.handle}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">
                © 2025 Hunain Ahmed. All Rights Reserved.
              </div>
              <div className="text-xs text-muted-foreground">
                &lt;/&gt; with <span className="align-middle">♥️</span> by Hunain Ahmed
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
