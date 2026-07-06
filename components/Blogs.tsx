
// components/Blogs.tsx

import Link from "next/link";
import { ArrowRight, Eye, MessageCircle } from "lucide-react";

const blogs = [
  {
    id: 1,
    category: "Deep Learning",
    title: "Building an Image Classification Model using TensorFlow & Keras",
    description:
      "Learn how to build an Image Classification model from scratch using TensorFlow, CNNs, Data Augmentation and TensorFlow Lite.",
    href: "/blog-1",
    views: "1.2K",
    comments: 6,
  },
  {
    id: 2,
    category: "Machine Learning",
    title: "House Price Prediction using Machine Learning",
    description:
      "Build an end-to-end Machine Learning pipeline using Scikit-Learn, preprocessing pipelines and Random Forest Regression.",
    href: "/blog-2",
    views: "980",
    comments: 8,
  },
  {
    id: 3,
    category: "Generative AI",
    title: "Understanding Retrieval-Augmented Generation (RAG)",
    description:
      "Learn document ingestion, embeddings, vector databases, retrieval, reranking and Ollama-powered local LLMs.",
    href: "/blog-3",
    views: "2.4K",
    comments: 14,
  },
];

export default function Blogs() {
  return (
    <section className="body-font text-gray-600 dark:text-gray-300 mt-2.5">
      <div className="container mx-auto px-5 py-24">
        <div className="flex flex-wrap -m-4">
          {blogs.map((blog) => (
            <div key={blog.id} className="p-4 lg:w-1/3">
              <div className="relative h-full overflow-hidden rounded-lg bg-gray-100 bg-opacity-75 px-8 pb-24 pt-16 text-center dark:bg-slate-900">

                <h2 className="mb-1 text-xs font-medium tracking-widest text-gray-400 uppercase">
                  {blog.category}
                </h2>

                <h1 className="title-font mb-3 text-xl font-medium text-gray-900 sm:text-2xl dark:text-white">
                  {blog.title}
                </h1>

                <p className="mb-3 leading-relaxed text-gray-600 dark:text-gray-400">
                  {blog.description}
                </p>

                <Link
                  href={blog.href}
                  className="inline-flex items-center text-indigo-500 transition hover:text-indigo-600"
                >
                  Learn More
                  <ArrowRight size={18} className="ml-2" />
                </Link>

                <div className="absolute bottom-0 left-0 flex w-full justify-center py-4 text-center leading-none">

                  <span className="mr-3 inline-flex items-center border-r-2 border-gray-200 py-1 pr-3 text-sm text-gray-400 dark:border-slate-700">
                    <Eye size={16} className="mr-1" />
                    {blog.views}
                  </span>

                  <span className="inline-flex items-center text-sm text-gray-400">
                    <MessageCircle size={16} className="mr-1" />
                    {blog.comments}
                  </span>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}