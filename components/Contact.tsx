import Link from "next/link";
import { meta, socialLinks } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-neutral-100 dark:border-neutral-800">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <p className="text-sm font-medium text-neutral-400 tracking-widest uppercase mb-4">
          Contact
        </p>

        <div className="max-w-xl">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white leading-tight mb-4">
            Lets work together
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed mb-10">
            Im currently open to new opportunities — freelance, full-time, or
            interesting side projects. If you have something in mind, drop me a
            line and I ll get back to you within a day or two.
          </p>

          {/* Primary CTA */}
          <Link
            href={`mailto:${meta.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-700 transition-colors dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 mb-10"
          >
            {meta.email}
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>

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
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}