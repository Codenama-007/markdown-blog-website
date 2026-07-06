// import Link from "next/link";
// import { ArrowRight } from "lucide-react";

const projects = [
  {
    category: "Generative AI",
    date: "2025",
    title: "Fitness Based RAG Application",
    description:
      "Built a Retrieval-Augmented Generation application that answers fitness and nutrition queries using vector embeddings, semantic search, and Large Language Models.",
  },
  {
    category: "Full Stack",
    date: "2025",
    title: "E-commerce Application using React & Django",
    description:
      "Developed a full-stack e-commerce platform with React, Django REST Framework, authentication, product management, shopping cart, and order processing.",
  },
  {
    category: "Web Development",
    date: "2024",
    title: "Real-Time Chat Application",
    description:
      "Created a real-time chat application using HTML, CSS, JavaScript, Flask, and Flask-SocketIO with instant messaging and multiple client support.",
  },
];

export default function Projects() {
  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container mx-auto px-5 py-24">
        <div className="-my-8 divide-y-2 divide-gray-200">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-wrap py-8 md:flex-nowrap"
            >
              <div className="mb-6 flex w-full flex-shrink-0 flex-col md:mb-0 md:w-64">
                <span className="title-font font-semibold text-white">
                  {project.category}
                </span>

                <span className="mt-1 text-sm text-white">
                  {project.date}
                </span>
              </div>

              <div className="md:flex-grow">
                <h2 className="title-font mb-3 text-2xl font-medium text-white">
                  {project.title}
                </h2>

                <p className="leading-relaxed">
                  {project.description}
                </p>

                <span className="mt-5 inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-600">
                  Coming Soon
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}