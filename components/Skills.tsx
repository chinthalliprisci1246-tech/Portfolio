import { skills } from "@/lib/data";
import type { SkillGroup } from "@/types";

function SkillCategory({ group }: { group: SkillGroup }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-neutral-400 tracking-widest uppercase mb-3">
        {group.category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {group.items.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-sm font-medium rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-900 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-neutral-100 dark:border-neutral-800">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <p className="text-sm font-medium text-neutral-400 tracking-widest uppercase mb-4">
          Skills
        </p>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white leading-tight mb-12">
          What I work with
        </h2>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-10">
          {skills.map((group) => (
            <SkillCategory key={group.category} group={group} />
          ))}
        </div>

      </div>
    </section>
  );
}