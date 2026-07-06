"use client";

import { useState } from "react";
import Link from "next/link";
import { GithubIcon  , LinkedinIcon} from "./icons";
import {
  Mail,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);

    // TODO:
    // Send with Resend / Nodemailer / Formspree / Server Action
  };

  return (
    <section className="bg-white py-24 transition-colors dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-6">

        {/* Heading */}

        <div className="mb-16 text-center">

          <span className="rounded-full bg-indigo-500/10 px-4 py-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
            Let's Connect
          </span>

          <h1 className="mt-5 text-5xl font-bold text-slate-900 dark:text-white">
            Contact Me
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Interested in AI Systems, Backend Engineering, Next.js,
            Open Source or just want to discuss technology?
            I'd love to hear from you.
          </p>

        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left */}

          <div>

            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Why reach out?
            </h2>

            <div className="mt-8 space-y-6">

              <div className="rounded-xl border p-5 dark:border-slate-800">
                <h3 className="font-semibold">
                  🤖 AI Engineering
                </h3>

                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  LLMs, RAG systems, AI Agents, Vector Databases and
                  Production AI.
                </p>
              </div>

              <div className="rounded-xl border p-5 dark:border-slate-800">
                <h3 className="font-semibold">
                  ⚙️ Backend Development
                </h3>

                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  Node.js, Express, PostgreSQL, APIs and scalable systems.
                </p>
              </div>

              <div className="rounded-xl border p-5 dark:border-slate-800">
                <h3 className="font-semibold">
                  🚀 Collaboration
                </h3>

                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  Open-source, hackathons, startups and exciting AI ideas.
                </p>
              </div>

            </div>

            <div className="mt-10 flex gap-6">

              <Link href="affanjavedshah@student.sfit.ac.in">
                <Mail className="h-6 w-6 hover:text-indigo-600" />
              </Link>

              <Link
                href="https://github.com/Codenama-007"
                target="_blank"
              >
                <GithubIcon/>
              </Link>

              <Link
                href="https://linkedin.com/in/affanjavedshah"
                target="_blank"
              >
                <LinkedinIcon/>
              </Link>

            </div>

          </div>

          {/* Right */}

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >

            <div className="space-y-6">

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full rounded-lg border bg-transparent px-4 py-3 outline-none focus:border-indigo-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full rounded-lg border bg-transparent px-4 py-3 outline-none focus:border-indigo-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Message
                </label>

                <textarea
                  rows={6}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-lg border bg-transparent px-4 py-3 outline-none focus:border-indigo-500"
                />

              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                <Send size={18} />
                Send Message
              </button>

            </div>

          </form>

        </div>
      </div>
    </section>
  );
}