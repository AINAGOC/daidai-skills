import { SKILLS, getSkillBySlug } from "@/lib/skills";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return SKILLS.map((s) => ({ slug: s.slug }));
}

async function getSkillMd(slug: string): Promise<string> {
  try {
    const url = `https://raw.githubusercontent.com/Daidai-inc/claude-code-skills/main/skills/${slug}/SKILL.md`;
    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  }
}

export default async function SkillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) notFound();

  const md = await getSkillMd(slug);
  const related = SKILLS.filter((s) => s.category === skill.category && s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-[#2e2e2e] bg-[#0f0f0f]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="text-lg font-black text-[#f97316] tracking-tight">
            ⚡ Daidai Skills
          </Link>
          <div className="flex items-center gap-3 text-sm text-[#888]">
            <Link href="/" className="hover:text-[#e5e5e5] transition-colors">← Back</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-start gap-5 mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background: skill.iconBg }}
          >
            {skill.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-black font-mono">{skill.name}</h1>
              {skill.free && (
                <span className="bg-[rgba(34,197,94,0.15)] text-[#22c55e] text-xs font-bold px-2 py-0.5 rounded">
                  FREE
                </span>
              )}
            </div>
            <div className="text-xs text-[#888] uppercase tracking-wider mb-3">{skill.category}</div>
            <p className="text-[#aaa] text-sm leading-relaxed">{skill.longDescription}</p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {skill.tags.map((tag) => (
            <span key={tag} className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-full px-3 py-1 text-xs text-[#888] font-mono">
              #{tag}
            </span>
          ))}
        </div>

        {/* Install */}
        <div className="bg-[#1a1a1a] border border-[#f97316]/30 rounded-xl p-6 mb-8">
          <h2 className="text-sm font-bold text-[#f97316] mb-3 uppercase tracking-wider">Install</h2>
          <div className="font-mono text-sm space-y-1">
            <div className="text-[#555]"># clone repo and copy skill</div>
            <div className="text-[#f97316]">git clone https://github.com/AINAGOC/claude-code-skills.git</div>
            <div className="text-[#f97316]">cp -r claude-code-skills/skills/{skill.slug} .claude/skills/</div>
          </div>
        </div>

        {/* Trigger */}
        <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6 mb-8">
          <h2 className="text-sm font-bold mb-3 uppercase tracking-wider text-[#888]">Trigger</h2>
          <div className="bg-[#252525] rounded-lg px-4 py-3 font-mono text-sm text-[#e5e5e5]">
            {skill.trigger}
          </div>
          <p className="text-xs text-[#555] mt-3">
            Once installed, Claude Code auto-loads SKILL.md. Use the trigger phrase to activate.
          </p>
        </div>

        {/* SKILL.md preview */}
        {md && (
          <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-6 mb-8">
            <h2 className="text-sm font-bold mb-4 uppercase tracking-wider text-[#888]">SKILL.md</h2>
            <pre className="text-xs text-[#888] leading-relaxed overflow-auto max-h-96 whitespace-pre-wrap">
              {md.slice(0, 2000)}{md.length > 2000 ? "\n..." : ""}
            </pre>
            <a
              href={`https://github.com/AINAGOC/claude-code-skills/blob/main/skills/${skill.slug}/SKILL.md`}
              target="_blank"
              className="inline-block mt-4 text-xs text-[#f97316] hover:underline"
            >
              View full SKILL.md on GitHub →
            </a>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-4">Related Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/skills/${r.slug}`}
                  className="bg-[#1a1a1a] border border-[#2e2e2e] hover:border-[#f97316] rounded-xl p-4 transition-all block"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                      style={{ background: r.iconBg }}
                    >
                      {r.icon}
                    </div>
                    <div className="font-bold text-sm font-mono">{r.name}</div>
                  </div>
                  <p className="text-[#888] text-xs leading-relaxed">{r.description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-[#2e2e2e] py-10 text-center text-[#555] text-sm mt-auto">
        <p>
          Built by{" "}
          <a href="https://daidai-inc.com" className="text-[#f97316] hover:underline">Daidai</a>
          {" · "}
          <a href="https://github.com/AINAGOC/claude-code-skills" target="_blank" className="text-[#f97316] hover:underline">GitHub</a>
        </p>
      </footer>
    </>
  );
}
