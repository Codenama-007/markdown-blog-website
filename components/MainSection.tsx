import React from 'react'
import Link from 'next/link';

const MainSection = () => {
      const cards = [
    {
      title: "👋 Who I Am",
      description:
        "Computer Engineering student passionate about Full Stack Development, AI, and Retrieval-Augmented Generation (RAG). I enjoy building projects that solve real-world problems.",
      button: "Read Blogs",
      href: "/blog",
      featured: false,
    },
    {
      title: "🚀 Tech Stack",
      description:
        "Next.js • React • Tailwind CSS • FastAPI • Python • PostgreSQL • MongoDB • Docker • Git",
      button: "View Projects",
      href: "/projects",
      featured: true,
    },
    {
      title: "✍️ What I Write",
      description:
        "Articles on Next.js, React, Python, FastAPI, AI, RAG, Web Development, System Design, and everything I learn along the way.",
      button: "Browse Articles",
      href: "/blogs",
      featured: false,
    },
    {
      title: "🎯 My Goal",
      description:
        "To document my learning journey, build production-ready software, and help other developers learn through practical content.",
      button: "Contact Me",
      href: "/contact",
      featured: false,
    },
  ];
  return (
     <section className="py-20">
            <div className="mx-auto max-w-7xl px-6">
              {/* Heading */}
    
              <div className="mx-auto mb-16 max-w-3xl text-center">
                <h2 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-5xl">
                  About Me
                </h2>
    
                <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  Sharing my journey as a Computer Engineering student while building
                  modern web applications, exploring AI, RAG, and documenting
                  everything I learn.
                </p>
              </div>
    
              {/* Cards */}
    
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
                {cards.map((card, index) => (
                  <div
                    key={index}
                    className={`flex h-full flex-col rounded-2xl border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-zinc-900 ${card.featured
                        ? "border-violet-600"
                        : "border-zinc-200 dark:border-zinc-800"
                      }`}
                  >
                    {card.featured && (
                      <span className="mb-6 w-fit rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                        Daily Driver
                      </span>
                    )}
    
                    <h3 className="mb-5 text-2xl font-bold text-zinc-900 dark:text-white">
                      {card.title}
                    </h3>
    
                    <p className="flex-grow leading-7 text-zinc-600 dark:text-zinc-400">
                      {card.description}
                    </p>
    
                    <Link
                      href={card.href}
                      className={`mt-8 flex items-center justify-center rounded-xl px-5 py-3 font-semibold transition ${card.featured
                          ? "bg-violet-600 text-white hover:bg-violet-700"
                          : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black"
                        }`}
                    >
                      {card.button}
                      <span className="ml-2">→</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
  )
}

export default MainSection