"use client";
import { useState } from "react";
import { SKILLS, CATEGORIES, type Category } from "@/lib/skills";
import Link from "next/link";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [search, setSearch] = useState("");

  const filtered = SKILLS.filter((s) => {
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      s.name.includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.tags.some((t) => t.includes(q));
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-[#2e2e2e] bg-[#0f0f0f]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-lg font-black text-[#f97316] tracking-tight">
            ⚡ Daidai Skills
          </Link>
          <div className="flex items-center gap-4">
            <a href="#skills" className="text-sm text-[#888] hover:text-[#e5e5e5] transition-colors">Browse</a>
            <a href="https://github.com/AINAGOC/claude-code-skills" target="_blank" className="text-sm text-[#888] hover:text-[#e5e5e5] transition-colors">GitHub</a>
            <a
              href="https://x.com/daidai_ai"
              target="_blank"
              className="text-sm px-3 py-1.5 rounded-lg border border-[#2e2e2e] hover:border-[#f97316] hover:text-[#f97316] transition-all"
            >
              @daidai_ai
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center py-24 px-6 max-w-3xl mx-auto">
        <div className="inline-block bg-[rgba(249,115,22,0.15)] text-[#f97316] border border-[rgba(249,115,22,0.3)] rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-widest mb-6">
          Claude Code Skills
        </div>
        <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-none mb-5">
          Build faster with<br />
          <span className="text-[#f97316]">battle-tested skills</span>
        </h1>
        <p className="text-[#888] text-lg max-w-xl mx-auto mb-8">
          {SKILLS.length} production-tested Claude Code skills. Free and open source.
          Add to any project in 30 seconds.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a
            href="https://github.com/AINAGOC/claude-code-skills"
            target="_blank"
            className="px-5 py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-lg transition-colors text-sm"
          >
            ⬇ Get Skills Free
          </a>
          <a
            href="#skills"
            className="px-5 py-2.5 border border-[#2e2e2e] hover:border-[#f97316] hover:text-[#f97316] font-semibold rounded-lg transition-all text-sm"
          >
            Browse All →
          </a>
        </div>
        <div className="mt-10 bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-5 text-left font-mono text-sm">
          <div className="text-[#555]"># clone and add a skill to your project</div>
          <div className="text-[#f97316]">git clone https://github.com/AINAGOC/claude-code-skills.git</div>
          <div className="text-[#f97316]">cp -r claude-code-skills/skills/diagram .claude/skills/</div>
        </div>
      </section>

      {/* STATS */}
      <div className="border-t border-b border-[#2e2e2e] py-8">
        <div className="max-w-3xl mx-auto flex justify-center gap-16 flex-wrap px-6">
          {[
            { num: `${SKILLS.length}`, label: "Skills Available" },
            { num: "5", label: "Categories" },
            { num: "100%", label: "Free & Open Source" },
            { num: "9K+", label: "Users in Production" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-black text-[#f97316]">{s.num}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-16" id="skills">
        <h2 className="text-2xl font-bold mb-2">All Skills</h2>
        <p className="text-[#888] mb-8">Every skill is quality-gated, bilingual (JA/EN), and composable.</p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-lg px-4 py-2.5 text-sm w-full sm:w-72 outline-none focus:border-[#f97316] transition-colors placeholder-[#555]"
          />
          <div className="flex gap-2 flex-wrap">
            {(["All", ...CATEGORIES] as (Category | "All")[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                  activeCategory === cat
                    ? "border-[#f97316] text-[#f97316] bg-[rgba(249,115,22,0.08)]"
                    : "border-[#2e2e2e] text-[#888] bg-[#1a1a1a] hover:border-[#f97316] hover:text-[#f97316]"
                }`}
              >
                {cat}
                {cat === "All"
                  ? ` (${SKILLS.length})`
                  : ` (${SKILLS.filter((s) => s.category === cat).length})`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill) => (
            <Link
              key={skill.slug}
              href={`/skills/${skill.slug}`}
              className="group bg-[#1a1a1a] border border-[#2e2e2e] hover:border-[#f97316] rounded-xl p-5 transition-all hover:-translate-y-0.5 block"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-bold text-sm font-mono">{skill.name}</div>
                  <div className="text-[10px] text-[#888] uppercase tracking-wider mt-0.5">{skill.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  {skill.free && (
                    <span className="bg-[rgba(34,197,94,0.15)] text-[#22c55e] text-[10px] font-bold px-2 py-0.5 rounded">
                      FREE
                    </span>
                  )}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                    style={{ background: skill.iconBg }}
                  >
                    {skill.icon}
                  </div>
                </div>
              </div>
              <p className="text-[#888] text-xs leading-relaxed mb-4">{skill.description}</p>
              <div className="bg-[#252525] rounded-md px-3 py-2 text-[11px] text-[#666] font-mono">
                {skill.trigger}
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-16 text-[#555]">
              No skills found for &ldquo;{search}&rdquo;
            </div>
          )}
        </div>
      </section>

      {/* WHY */}
      <section className="border-t border-[#2e2e2e] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">Why Daidai Skills?</h2>
          <p className="text-[#888] mb-10">Not another list of prompts. Real skills for real production workloads.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🏟️", title: "Production-tested", body: "Built for the 2026 Asian Games system. 9,000+ users. Real stakes." },
              { icon: "✅", title: "Quality-gated", body: "Every skill passes a 3-reviewer Agent Teams review. No junk." },
              { icon: "🔗", title: "Composable", body: "investigate → verify-loop → careful for safe production fixes." },
              { icon: "🌏", title: "Bilingual", body: "Triggers in Japanese and English. Talk to Claude naturally." },
            ].map((f) => (
              <div key={f.title} className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-bold mb-2 text-sm">{f.title}</h3>
                <p className="text-[#888] text-xs leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#2e2e2e] py-10 text-center text-[#555] text-sm mt-auto">
        <p>
          Built by{" "}
          <a href="https://daidai-inc.com" className="text-[#f97316] hover:underline">Daidai</a>
          {" · "}
          <a href="https://github.com/AINAGOC/claude-code-skills" target="_blank" className="text-[#f97316] hover:underline">GitHub</a>
          {" · "}
          <a href="https://x.com/daidai_ai" target="_blank" className="text-[#f97316] hover:underline">@daidai_ai</a>
        </p>
        <p className="mt-2 text-xs">MIT License · Free forever</p>
      </footer>
    </>
  );
}
