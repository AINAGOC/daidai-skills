export type Category = "Design" | "Dev & Quality" | "Strategy" | "AI & Agents" | "Security";

export type Skill = {
  slug: string;
  name: string;
  category: Category;
  description: string;
  longDescription: string;
  trigger: string;
  icon: string;
  iconBg: string;
  free: boolean;
  tags: string[];
  githubPath: string;
};

// 公開スキル: 汎用・標準化可能なもののみ（AXIS/JTB/AINAGOC固有は非公開）
export const SKILLS: Skill[] = [
  {
    slug: "diagram",
    name: "diagram",
    category: "Design",
    description: "Generate diagrams as HTML+Tailwind CSS → PNG. SNS, slides, blog — all sizes.",
    longDescription: "SNS投稿・プレゼン・ブログ用の高品質な図解をHTML+Tailwind CSSで生成し、PNGに変換する。1080x810（Note）/ 1080x1080（SNS）/ 1280x720（スライド）に対応。Playwright経由で自動PNG変換。",
    trigger: '"図解して" / "create a diagram"',
    icon: "🎨",
    iconBg: "rgba(249,115,22,0.15)",
    free: true,
    tags: ["html", "tailwind", "png", "sns", "visualization"],
    githubPath: "skills/diagram",
  },
  {
    slug: "frontend-slides",
    name: "frontend-slides",
    category: "Design",
    description: "Create animation-rich HTML presentations from scratch or convert from PowerPoint.",
    longDescription: "HTMLベースのリッチなプレゼンテーションをゼロから生成、またはPowerPointから変換する。アニメーション・グラデーション・インタラクションを含む本格的なスライドを数分で作成。",
    trigger: '"スライド作って" / "create slides"',
    icon: "📊",
    iconBg: "rgba(168,85,247,0.15)",
    free: true,
    tags: ["html", "animation", "presentation", "powerpoint"],
    githubPath: "skills/frontend-slides",
  },
  {
    slug: "verify-loop",
    name: "verify-loop",
    category: "Dev & Quality",
    description: "Forced verification gate after code changes. Runs tests, checks exit codes — no skipping.",
    longDescription: "コード修正後に必ず実行する検証ゲート。improvement_loop.shによるスコアリング＋全体通しテスト（exit 0必須）。「手動で確認した」は禁止。ツールが走った記録が必要。",
    trigger: '"検証して" / "verify this works"',
    icon: "✅",
    iconBg: "rgba(34,197,94,0.15)",
    free: true,
    tags: ["testing", "quality", "ci", "verification"],
    githubPath: "skills/verify-loop",
  },
  {
    slug: "python-development",
    name: "python-development",
    category: "Dev & Quality",
    description: "Modern Python 3.12+ with Django/FastAPI, async patterns, and production standards.",
    longDescription: "Python 3.12+でのモダンな開発ガイド。Django・FastAPI・asyncパターン・型ヒント・pytest・Dockerを含む本番基準の実装。Ruff/mypy/pre-commitの設定も込み。",
    trigger: "Python project context",
    icon: "🐍",
    iconBg: "rgba(59,130,246,0.15)",
    free: true,
    tags: ["python", "django", "fastapi", "async", "testing"],
    githubPath: "skills/python-development",
  },
  {
    slug: "plan-ceo-review",
    name: "plan-ceo-review",
    category: "Strategy",
    description: "CEO-perspective decision review. 5-angle analysis with a clear approve/reject verdict.",
    longDescription: "CEO視点での意思決定レビュー。市場性・収益性・実行可能性・リスク・タイミングの5軸で分析し、承認/棄却の明確な判定を出す。「進めていい？」文脈で自動発動。",
    trigger: '"CEOレビュー" / "should we do this?"',
    icon: "👔",
    iconBg: "rgba(249,115,22,0.15)",
    free: true,
    tags: ["strategy", "decision", "ceo", "review"],
    githubPath: "skills/plan-ceo-review",
  },
  {
    slug: "office-hours",
    name: "office-hours",
    category: "Strategy",
    description: "Quick idea validation. Brainstorm → find the holes → go/stop decision in minutes.",
    longDescription: "アイデア検証・クイック相談スキル。ざっくりしたアイデアをその場でブレスト→穴を見つける→続ける/やめる判定。決断したら decision_log.md に自動追記。",
    trigger: '"ちょっと相談" / "sanity check this idea"',
    icon: "💡",
    iconBg: "rgba(34,197,94,0.15)",
    free: true,
    tags: ["ideation", "brainstorm", "validation", "decision"],
    githubPath: "skills/office-hours",
  },
  {
    slug: "agent-memory",
    name: "agent-memory",
    category: "AI & Agents",
    description: "Persistent memory across conversations. Save and recall facts, decisions, and preferences.",
    longDescription: "会話をまたいだ永続メモリシステム。user/feedback/project/referenceの4タイプでファイル保存。MEMORY.mdをインデックスとして管理。「覚えておいて」で即保存。",
    trigger: '"覚えておいて" / "remember this"',
    icon: "🧠",
    iconBg: "rgba(249,115,22,0.15)",
    free: true,
    tags: ["memory", "persistence", "context", "agents"],
    githubPath: "skills/agent-memory",
  },
  {
    slug: "daily-schedule",
    name: "daily-schedule",
    category: "AI & Agents",
    description: "15-min time-blocked daily schedule from Google Calendar + task list.",
    longDescription: "Google Calendar MCPで今日の予定を取得し、tasks.mdのWIPタスクと統合して15分刻みの優先度付き工程表を生成。「おはよう」で自動発動。",
    trigger: '"今日の予定" / "good morning"',
    icon: "📅",
    iconBg: "rgba(34,197,94,0.15)",
    free: true,
    tags: ["calendar", "schedule", "productivity", "planning"],
    githubPath: "skills/daily-schedule",
  },
  {
    slug: "find-skills",
    name: "find-skills",
    category: "AI & Agents",
    description: "Discover and install skills for any task. Claude tells you which skill fits and installs it.",
    longDescription: "スキル発見・インストール支援。「〜するスキルある？」で検索→提案→npx skills installまで完結。スキルマーケットのエントリーポイント。",
    trigger: '"スキル探して" / "is there a skill for this?"',
    icon: "🔎",
    iconBg: "rgba(59,130,246,0.15)",
    free: true,
    tags: ["discovery", "install", "marketplace", "agents"],
    githubPath: "skills/find-skills",
  },
  {
    slug: "skill-creator",
    name: "skill-creator",
    category: "AI & Agents",
    description: "Interactively create new SKILL.md files from scratch with guided prompts.",
    longDescription: "新規スキルをゼロから対話的に作成するガイド。トリガー設計・実行手順・注意事項・quality gate通過まで一気通貫でサポート。",
    trigger: '"スキル作って" / "create a new skill"',
    icon: "🛠️",
    iconBg: "rgba(249,115,22,0.15)",
    free: true,
    tags: ["creation", "design", "skill-dev", "agents"],
    githubPath: "skills/skill-creator",
  },
];

export const CATEGORIES: Category[] = [
  "Design",
  "Dev & Quality",
  "Strategy",
  "AI & Agents",
  "Security",
];

export function getSkillBySlug(slug: string): Skill | undefined {
  return SKILLS.find((s) => s.slug === slug);
}

export function getSkillsByCategory(category: Category): Skill[] {
  return SKILLS.filter((s) => s.category === category);
}
