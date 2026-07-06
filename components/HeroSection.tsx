"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";
import Image from "next/image"

export default function HeroSection() {
    const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Initialize Typed instance
    const typed = new Typed(el.current, {
      strings: ["Python" , "Flask" , "Fastapi" , "Machine Learning" , "Deep Learning" ,  "JavaScript" , "TypeScript" , "React.js" , "Next.js" , "Tailwind CSS"] ,
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
    });

    // Destroy Typed instance on unmounting to prevent memory leaks
    return () => {
      typed.destroy();
    };
  }, []);

    return (
        <section className="container mx-auto flex flex-col-reverse items-center gap-10 px-6 py-12 lg:flex-row lg:gap-16">
        {/* Left Section */}
        <div className="w-full text-center lg:w-1/2 lg:text-left">
          <h1 className="text-3xl font-bold leading-tight text-gray-800 sm:text-4xl md:text-5xl dark:text-gray-200">
            Hi <span className="font-semibold">I am Affan Shah</span> and I 
            <br className="hidden lg:block" />
            Have Learnt so far {" "}
            <span className="font-medium decoration-primary">
               Building <span ref={el}  />
            </span>
          </h1>

          <p className="mt-6 text-base leading-7 text-gray-500 sm:text-lg dark:text-gray-300">
            Currently I am a 4th Year Engineering Student at SFIT 
            <br className="hidden lg:block" />
            and i wanna become an AI System Engineer
          </p>

          {/* Search Box */}
          <div className="mt-8 w-full rounded-xl border border-gray-300 bg-transparent p-1 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 dark:border-gray-700 lg:w-2/3">
            <form
              action="https://www.creative-tim.com/twcomponents/search"
              className="flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="search"
                name="query"
                placeholder="It Wont Work "
                required
                className="h-12 flex-1 rounded-lg bg-transparent px-4 text-gray-700 placeholder-gray-400 outline-none dark:text-gray-200"
              />

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center rounded-lg bg-primary px-6 text-white transition hover:bg-primary/80 sm:w-12 sm:px-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex w-full justify-center lg:w-1/2">
          <Image
            src="https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg"
            alt="Tailwind CSS Components"
            width={600}
            height={600}
            priority
            className="h-auto w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
          />
        </div>
      </section>
    )
}