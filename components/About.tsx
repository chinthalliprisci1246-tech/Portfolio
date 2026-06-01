import Image from "next/image";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-neutral-100 dark:border-neutral-800">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Label */}
        <p className="text-sm font-medium text-neutral-400 tracking-widest uppercase mb-4">
          About
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Left — Bio */}
          <div>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
              A little bit about me
            </h2>

            <div className="space-y-4">
              {about.bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-neutral-500 dark:text-neutral-400 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Highlights */}
            <ul className="mt-8 space-y-2">
              {about.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Avatar */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <Image
                src="/profile.jpg"
                alt="Krishna"
                fill
                className="object-cover"
                sizes="256px"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}