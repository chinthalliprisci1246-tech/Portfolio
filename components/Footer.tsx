import Link from "next/link";
import { meta, socialLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-100 dark:border-neutral-800 py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Left — copyright */}
        <p className="text-sm text-neutral-400">
          © {year} {meta.name}. All rights reserved.
        </p>

        {/* Right — social links */}
        <div className="flex items-center gap-6">
          {socialLinks.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              {s.label}
            </Link>
          ))}
          <Link
            href={`mailto:${meta.email}`}
            className="text-sm text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Email
          </Link>
        </div>

      </div>
    </footer>
  );
}