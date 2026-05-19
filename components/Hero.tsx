import Link from "next/link";
import { meta, socialLinks } from "@/lib/data";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-24">

        {/* Eyebrow */}
        <p className="text-sm font-medium text-neutral-400 tracking-widest uppercase mb-4">
          Available for work
        </p>

        {/* Heading */}
        <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900 dark:text-white leading-tight mb-6">
          Hi, Im <br />
          <span className="text-neutral-400">{meta.name}</span>
        </h1>

        {/* Role + Tagline */}
        <p className="text-lg sm:text-xl text-neutral-500 dark:text-neutral-400 max-w-xl mb-10 leading-relaxed">
          <span className="text-neutral-900 dark:text-white font-medium">
            {meta.role}
          </span>
          {" — "}
          {meta.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mb-16">
          <Link
            href="#projects"
            className="px-6 py-3 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-700 transition-colors dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            View Projects
          </Link>

          <Link
            href={`mailto:${meta.email}`}
            className="px-6 py-3 border border-neutral-200 text-neutral-700 text-sm font-medium rounded-lg hover:border-neutral-400 hover:text-green-900 transition-colors dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-500"
          >
            Get in Touch
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}