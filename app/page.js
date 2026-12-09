import Image from "next/image";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPython,
  SiPandas,
  SiNumpy,
  SiMysql,
} from "react-icons/si";

/* ========================================================= */
/* PROJECTS */
/* ========================================================= */

const items = [
  {
    image: "/chatapp.webp",
    link: "https://unrealchat.vercel.app/",
    title: "JustChat",
    description:
      "A real-time chat application for conversations and community discussions.",
  },
  {
    image: "/ai.webp",
    link: "https://insight-iq-ai.vercel.app/",
    title: "Insight-Iq AI",
    description:
      "An AI-powered application for insights and intelligent information analysis.",
  },
  {
    image: "/blog.webp",
    link: "https://blog-aradhy.vercel.app/",
    title: "Developer Blog",
    description:
      "A modern blog platform for publishing and exploring developer content.",
  },
  {
    image: "/url.webp",
    link: "https://linkly-vert.vercel.app",
    title: "Linkly URL Shortener",
    description:
      "A fast URL shortening application for creating and managing shareable links.",
  },
  {
    image: "/ecommerce.webp",
    link: "https://mushed.vercel.app/",
    title: "Mushed Ecommerce",
    description:
      "A modern ecommerce experience for discovering and purchasing products.",
  },
  {
    link: "https://word-completion.streamlit.app/",
    title: "Word Completion",
    image: "/word.png",
    description:
      "An LSTM-based next-word prediction app built with Streamlit.",
  },
  {
    link: "https://firstmodelaradhy.streamlit.app/",
    title: "Heart Attack Predictor",
    image: "/diasease.png",
    description:
      "A machine-learning app that predicts heart attack risk from health details.",
  },
  {
    link: "https://agenticaihi.streamlit.app/",
    title: "Generative AI Chatbot",
    image: "/genai.png",
    description:
      "A generative AI chatbot with selectable conversation modes.",
  },
  {
    link: "https://depression-predictor-as.streamlit.app/",
    title: "Depression Predictor",
    image: "/depression.png",
    description:
      "A machine-learning app that estimates depression risk from personal and social information.",
  },
];

const specializations = [
  "Data Science",
  "AI Engineering",
  "Generative AI (Gen AI)",
  "Machine Learning (ML)",
  "Deep Learning (DL)",
];

/* ========================================================= */
/* TECH LOGOS */
/* ========================================================= */

const techLogos = [
  {
    node: <SiHtml5 />,
    title: "HTML5",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    node: <SiJavascript />,
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    node: <SiReact />,
    title: "React",
    href: "https://react.dev",
  },
  {
    node: <SiNextdotjs />,
    title: "Next.js",
    href: "https://nextjs.org",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  {
    node: <SiNodedotjs />,
    title: "Node.js",
    href: "https://nodejs.org",
  },
  {
    node: <SiMongodb />,
    title: "MongoDB",
    href: "https://www.mongodb.com",
  },
  {
    node: <SiGit />,
    title: "Git",
    href: "https://git-scm.com",
  },
  {
    node: <SiGithub />,
    title: "GitHub",
    href: "https://github.com",
  },
  {
    node: <SiPython />,
    title: "Python",
    href: "https://www.python.org",
  },
  {
    node: <SiPandas />,
    title: "Pandas",
    href: "https://pandas.pydata.org",
  },
  {
    node: <SiNumpy />,
    title: "NumPy",
    href: "https://numpy.org",
  },
  {
    node: <SiMysql />,
    title: "MySQL",
    href: "https://www.mysql.com",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050509] text-white">

      {/* ===================================================== */}
      {/* HERO + NAV */}
      {/* ===================================================== */}

      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 45%, rgba(82,39,255,.2), transparent 58%), linear-gradient(rgba(188,174,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(188,174,255,.055) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 64px 64px, 64px 64px",
            maskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 78%)",
          }}
        />

        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-6 sm:px-8 lg:px-16">
          <a
            href="#home"
            className="text-sm font-semibold tracking-wide text-white"
          >
            Aradhy Shrestha
          </a>

          <details className="group relative">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white backdrop-blur-md transition-colors hover:bg-white/10 [&::-webkit-details-marker]:hidden">
              <span>Menu</span>
              <span
                aria-hidden="true"
                className="text-[#bcaeff] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <nav
              aria-label="Main navigation"
              className="absolute right-0 top-14 w-56 rounded-2xl border border-white/10 bg-[#0b0a14]/95 p-3 shadow-2xl backdrop-blur-xl"
            >
              <ul className="space-y-1">
                {[
                  ["Home", "#home"],
                  ["About", "#about"],
                  ["Skills", "#skills"],
                  ["Projects", "#projects"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="block rounded-xl px-4 py-3 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex gap-4 border-t border-white/10 px-4 pt-3">
                {[
                  ["GitHub", "https://github.com/AradhyShrestha"],
                  [
                    "LinkedIn",
                    "https://www.linkedin.com/in/aradhy-shrestha-2a1343391",
                  ],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/45 transition-colors hover:text-white"
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
            </nav>
          </details>
        </div>

        {/* ================================================= */}
        {/* HERO CONTENT */}
        {/* ================================================= */}

        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-center px-5 sm:px-8 lg:px-16"
        >
          <div className="mx-auto w-full max-w-7xl">

            <div className="max-w-6xl">

              <h1 className="max-w-5xl text-[clamp(3.3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
                Aradhy Shrestha — Building digital
                <br />

                <span className="bg-gradient-to-r from-white via-[#bcaeff] to-[#6f4cff] bg-clip-text text-transparent">
                  experiences
                </span>{" "}
                that stand out.
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-white/60 sm:mt-8 sm:text-lg sm:leading-8 md:text-xl">
                Hi, I’m{" "}
                <span className="font-medium text-white">
                  Aradhy Shrestha
                </span>
                . I build modern websites, web applications and interactive
                digital experiences with a focus on clean design, performance
                and creativity.
              </p>

              <div className="pointer-events-auto mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">

                <a
                  href="#projects"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(124,92,255,0.35)] sm:px-7 sm:py-3.5"
                >
                  View My Work

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/10 sm:px-7 sm:py-3.5"
                >
                  Let&apos;s Connect
                </a>

              </div>

            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* SCROLL */}
        {/* ================================================= */}

        <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-white/40 sm:bottom-8">
          <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.25em] sm:text-[10px] sm:tracking-[0.3em]">
            Scroll to explore
          </span>

          <div className="h-8 w-[1px] overflow-hidden bg-white/10 sm:h-10">
            <div className="h-1/2 w-full animate-pulse bg-[#7c5cff]" />
          </div>
        </div>

        {/* ================================================= */}
        {/* GLOW */}
        {/* ================================================= */}

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5227FF]/10 blur-[110px] sm:h-[400px] sm:w-[400px] sm:blur-[130px] lg:h-[500px] lg:w-[500px] lg:blur-[140px]" />

      </section>

      {/* ===================================================== */}
      {/* EVERYTHING BELOW HERO */}
      {/* ===================================================== */}

      <div className="overflow-x-hidden">

        {/* ================================================= */}
        {/* ABOUT */}
        {/* ================================================= */}

        <section
          id="about"
          className="defer-about relative z-10 overflow-hidden border-t border-white/5 bg-[#050509] px-5 py-28 sm:px-8 sm:py-32 lg:px-16 lg:py-40"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 flex items-center justify-center gap-2 sm:mb-14 sm:gap-3 lg:justify-start">
              <span className="h-px w-8 bg-[#7d62ff] sm:w-14" />

              <span className="text-xs uppercase tracking-[0.28em] text-white/40 sm:text-sm sm:tracking-[0.35em]">
                About Me
              </span>
            </div>

            <div className="mx-auto max-w-6xl lg:mx-0">
              <p className="text-[clamp(2.8rem,8vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
                I’m a developer who loves turning ideas into experiences.
              </p>
            </div>

            <div className="mt-16 grid gap-14 sm:mt-20 lg:mt-24 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">

              <div className="min-w-0">

                <p className="max-w-5xl text-xl leading-[1.6] text-white/70 sm:text-2xl lg:text-3xl">
                  Hi, I’m{" "}
                  <span className="text-white">Aradhy Shrestha</span>. I’m
                  passionate about building modern websites and web
                  applications that feel different from the ordinary.
                </p>

                <p className="mt-8 max-w-4xl text-base leading-8 text-white/45 sm:mt-10 sm:text-xl sm:leading-9">
                  What started as an interest in technology turned into a
                  passion for creating things on the web. I enjoy taking an
                  idea, breaking it down, designing the experience and then
                  bringing it to life through code.
                </p>

                <p className="mt-7 max-w-4xl text-base leading-8 text-white/45 sm:mt-8 sm:text-xl sm:leading-9">
                  I’m especially interested in interactive interfaces, creative
                  animations and the little details that make a website feel
                  polished. For me, good development is a combination of strong
                  engineering, thoughtful design and curiosity to keep learning.
                </p>

                <p className="mt-7 max-w-4xl text-base leading-8 text-white/45 sm:mt-8 sm:text-xl sm:leading-9">
                  I’m constantly building, experimenting and exploring new
                  ideas. Every project is another opportunity to learn something
                  new and push what I can create a little further.
                </p>

                <div className="mt-12 grid grid-cols-2 gap-y-10 border-t border-white/10 pt-8 sm:mt-16 sm:grid-cols-3 sm:pt-10">

                  <div>
                    <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      10+
                    </p>

                    <p className="mt-2 text-xs text-white/35 sm:mt-3 sm:text-sm">
                      Projects Built
                    </p>
                  </div>

                  <div>
                    <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      1+
                    </p>

                    <p className="mt-2 text-xs text-white/35 sm:mt-3 sm:text-sm">
                      Years of Learning
                    </p>
                  </div>

                  <div>
                    <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      ∞
                    </p>

                    <p className="mt-2 text-xs text-white/35 sm:mt-3 sm:text-sm">
                      Ideas Ahead
                    </p>
                  </div>

                </div>
              </div>

              <div className="relative min-w-0 lg:pt-6">

                <div className="lg:sticky lg:top-28">

                  <p className="text-xs uppercase tracking-[0.3em] text-[#8d75ff] sm:tracking-[0.35em]">
                    Who I Am
                  </p>

                  <h3 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
                    Curious by nature.
                    <br />
                    Creative by choice.
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-white/40 sm:mt-6 sm:text-base sm:leading-8">
                    I like learning by building. Whether it’s experimenting
                    with a new technology or creating an entire product from
                    scratch, I’m always looking for something new to explore.
                  </p>

                  <div className="mt-8 h-px w-full bg-white/10 sm:mt-10" />

                  <div className="mt-7 space-y-5 sm:mt-8">

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs text-white/35 sm:text-sm">
                        Based in
                      </span>

                      <span className="text-xs text-white/70 sm:text-sm">
                        India
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs text-white/35 sm:text-sm">
                        Focus
                      </span>

                      <span className="text-right text-xs text-white/70 sm:text-sm">
                        Web Development
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs text-white/35 sm:text-sm">
                        Currently
                      </span>

                      <span className="text-right text-xs text-white/70 sm:text-sm">
                        Building & Learning
                      </span>
                    </div>

                  </div>

                </div>
              </div>

            </div>

            <div className="mt-20 border-t border-white/10 pt-10 sm:mt-28 sm:pt-12">
              <p className="max-w-6xl text-[clamp(1.8rem,4vw,4.5rem)] leading-[1.15] tracking-[-0.035em] text-white/40">
                I’m not trying to build more websites. I’m trying to build
                experiences worth remembering.
              </p>
            </div>

          </div>
        </section>

        <hr className="border-gray-800" />

        {/* ================================================= */}
        {/* SKILLS */}
        {/* ================================================= */}

        <section
          id="skills"
          className="defer-skills relative overflow-hidden bg-[#050509] py-20 sm:py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">

            <div className="mb-12 flex items-center justify-center gap-2 sm:mb-14 sm:gap-3">
              <span className="h-px w-8 bg-[#7d62ff] sm:w-14" />

              <span className="text-xs uppercase tracking-[0.28em] text-white/40 sm:text-sm sm:tracking-[0.35em]">
                Tech Stack
              </span>
            </div>

            <h2 className="max-w-5xl text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white">
              The technologies behind
              <span className="text-white/30"> what I build.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/45 sm:text-lg sm:leading-8">
              I work across modern web development, backend systems and
              data-focused technologies, constantly exploring new tools to
              improve what I create.
            </p>
          </div>

          <ul
            aria-label="Technologies"
            className="mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-3 px-5 sm:mt-14 sm:grid-cols-3 sm:px-8 md:grid-cols-4 lg:grid-cols-7 lg:px-16"
          >
            {techLogos.map(({ node, title, href }) => (
              <li key={title}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 text-sm text-white/60 transition-colors hover:border-white/20 hover:text-white"
                >
                  <span aria-hidden="true" className="text-xl text-[#a997ff]">
                    {node}
                  </span>
                  {title}
                </a>
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-8 max-w-7xl px-5 sm:mt-10 sm:px-8 lg:px-16">

            <div className="flex flex-col gap-6 border-t border-white/10 pt-7 sm:gap-8 sm:pt-8 md:flex-row md:items-center md:justify-between">

              <p className="max-w-xl text-sm leading-7 text-white/35 sm:text-base">
                Always learning, experimenting and adding new tools to my
                workflow. The stack keeps evolving as I take on new projects
                and challenges.
              </p>

              <ul
                aria-label="Specializations"
                className="flex flex-wrap gap-2 sm:gap-3"
              >
                {[
                  "Web Development",
                  "Data Analytics",
                  ...specializations,
                ].map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 px-3 py-2 text-[11px] text-white/40 sm:px-4 sm:text-xs"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

            </div>
          </div>
        </section>

        <hr className="border-gray-800" />

        {/* ================================================= */}
        {/* PROJECTS */}
        {/* ================================================= */}

        <section
          id="projects"
          className="defer-projects relative overflow-hidden bg-[#050509] px-5 py-28 sm:px-8 sm:py-32 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 sm:mb-16">

              <div className="mb-10 flex items-center justify-center gap-2 sm:mb-12 sm:gap-3">
                <span className="h-px w-8 bg-[#7d62ff] sm:w-14" />

                <span className="text-xs uppercase tracking-[0.28em] text-white/40 sm:text-sm sm:tracking-[0.35em]">
                  Projects
                </span>
              </div>

              <h2 className="max-w-5xl text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white">
                Things I’ve
                <span className="text-white/25"> built.</span>
              </h2>

              <p className="mt-6 max-w-3xl text-sm leading-7 text-white/40 sm:text-lg sm:leading-8">
                A collection of projects I’ve created while exploring web
                development, AI and creative digital experiences. Each project
                has been an opportunity to learn, experiment and build
                something real.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <article
                  key={project.title}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition-colors hover:border-[#8d75ff]/50"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    aria-label={`Visit ${project.title}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} application screenshot`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between bg-[radial-gradient(ellipse_at_75%_25%,rgba(125,98,255,.32),transparent_55%),linear-gradient(135deg,#17132b,#090910)] p-6 transition-transform duration-500 group-hover:scale-105 sm:p-8">
                          <span className="text-xs uppercase tracking-[0.25em] text-white/45">
                            Streamlit App
                          </span>
                          <span className="text-2xl font-semibold tracking-tight text-white/85 sm:text-3xl">
                            {project.image}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="flex items-center justify-between gap-3 text-lg font-semibold text-white">
                        {project.title}
                        <span
                          aria-hidden="true"
                          className="text-[#a997ff] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        >
                          ↗
                        </span>
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/45">
                        {project.description}
                      </p>
                    </div>
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10 md:grid-cols-3">

              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/30 sm:text-xs">
                  What I Build
                </p>

                <p className="mt-3 text-base leading-7 text-white/65 sm:text-lg">
                  Websites, web applications and interactive experiences.
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/30 sm:text-xs">
                  Approach
                </p>

                <p className="mt-3 text-base leading-7 text-white/65 sm:text-lg">
                  Design with purpose. Build with clean code.
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/30 sm:text-xs">
                  Currently
                </p>

                <p className="mt-3 text-base leading-7 text-white/65 sm:text-lg">
                  Learning, experimenting and building new ideas.
                </p>
              </div>

            </div>

            <div className="mt-16 sm:mt-20">
              <p className="max-w-4xl text-[clamp(1.6rem,4vw,3rem)] leading-relaxed tracking-tight text-white/30">
                Every project starts as an idea.
                <span className="text-white/60">
                  {" "}The fun part is turning it into something people can
                  actually use.
                </span>
              </p>
            </div>

          </div>
        </section>

        {/* ================================================= */}
        {/* CONTACT */}
        {/* ================================================= */}

        <section
          id="contact"
          className="defer-contact relative overflow-hidden border-t border-white/5 bg-[#050509] px-5 py-28 sm:px-8 sm:py-32 lg:px-16 lg:py-36"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5227FF]/10 blur-[120px] sm:h-[450px] sm:w-[450px] sm:blur-[150px] lg:h-[550px] lg:w-[550px] lg:blur-[170px]" />

          <div className="relative z-10 mx-auto max-w-7xl">

            <div className="mb-10 flex items-center justify-center gap-2 sm:mb-12 sm:gap-3">
              <span className="h-px w-8 bg-[#7d62ff] sm:w-14" />

              <span className="text-xs uppercase tracking-[0.28em] text-white/40 sm:text-sm sm:tracking-[0.35em]">
                Contact Me
              </span>
            </div>

            <h2 className="max-w-6xl text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-white">
              Let&apos;s create
              <br />

              <span className="bg-gradient-to-r from-white via-[#bcaeff] to-[#6f4cff] bg-clip-text text-transparent">
                something great.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-7 text-white/45 sm:mt-10 sm:text-xl sm:leading-8">
              Got an idea, a project, or something you want to bring to life?
              I’m always open to interesting projects, creative collaborations
              and conversations about technology and building things for the
              web.
            </p>

            <div className="mt-14 grid max-w-6xl gap-10 border-t border-white/10 pt-8 sm:mt-20 sm:gap-12 sm:pt-10 md:grid-cols-2">

              <a
                href="mailto:aradhyshrestha1509@email.com"
                className="group min-w-0"
              >
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/30 sm:text-xs sm:tracking-[0.3em]">
                  Email
                </p>

                <div className="mt-4 flex min-w-0 items-center justify-between gap-4 border-b border-white/10 pb-5">

                  <span className="min-w-0 break-all text-lg font-medium text-white/75 transition-colors duration-300 group-hover:text-white sm:text-2xl md:text-3xl lg:text-4xl">
                    aradhyshrestha1509@email.com
                  </span>

                  <span className="shrink-0 text-xl text-white/25 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#8d75ff] sm:text-2xl">
                    ↗
                  </span>

                </div>
              </a>

              <div className="min-w-0">

                <p className="text-[11px] uppercase tracking-[0.25em] text-white/30 sm:text-xs sm:tracking-[0.3em]">
                  Open to
                </p>

                <p className="mt-4 text-xl leading-9 text-white/65 sm:text-2xl sm:leading-10 md:text-3xl">
                  Freelance Projects
                  <br />
                  Collaborations
                  <br />
                  Interesting Ideas
                </p>

              </div>

            </div>

            <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-7 sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4 sm:pt-8 lg:gap-x-10">

              <span className="text-[11px] uppercase tracking-[0.25em] text-white/25 sm:text-xs sm:tracking-[0.3em]">
                Find me
              </span>

              <a
                href="https://github.com/AradhyShrestha"
                target="_blank"
                rel="noreferrer"
                className="w-fit text-sm text-white/45 transition-colors hover:text-white sm:text-base"
              >
                GitHub ↗
              </a>

              <a
                href="https://instagram.com/Aradhysh_18"
                target="_blank"
                rel="noreferrer"
                className="w-fit text-sm text-white/45 transition-colors hover:text-white sm:text-base"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.linkedin.com/in/aradhy-shrestha-2a1343391"
                target="_blank"
                rel="noreferrer"
                className="w-fit text-sm text-white/45 transition-colors hover:text-white sm:text-base"
              >
                LinkedIn ↗
              </a>

            </div>

            <div className="mt-16 sm:mt-24">
              <p className="max-w-5xl text-[clamp(1.6rem,4vw,3rem)] leading-relaxed tracking-tight text-white/25">
                Have something in mind?
                <span className="text-white/60">
                  {" "}Let’s make it real.
                </span>
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
