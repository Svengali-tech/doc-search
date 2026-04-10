import { PopularDoc } from "@/types";

export const LANGUAGES: string[] = [
  "JavaScript", "TypeScript", "Python", "Rust", "Go", "Java", "C++", "C#",
  "Ruby", "PHP", "Swift", "Kotlin", "Dart", "Scala", "R", "Elixir", "Haskell",
  "Zig", "Lua", "Perl", "Shell/Bash", "SQL", "GraphQL", "HTML/CSS", "Other",
];

export const POPULAR_DOCS: PopularDoc[] = [
  { name: "React", url: "https://react.dev/reference/react" },
  { name: "Next.js", url: "https://nextjs.org/docs" },
  { name: "Python stdlib", url: "https://docs.python.org/3/" },
  { name: "Node.js", url: "https://nodejs.org/en/docs/" },
  { name: "MDN Web", url: "https://developer.mozilla.org/en-US/docs/Web" },
  { name: "Rust Book", url: "https://doc.rust-lang.org/book/" },
  { name: "Go stdlib", url: "https://pkg.go.dev/std" },
  { name: "Tailwind", url: "https://tailwindcss.com/docs" },
  { name: "Supabase", url: "https://supabase.com/docs" },
  { name: "Prisma", url: "https://www.prisma.io/docs" },
  { name: "Fastify", url: "https://fastify.dev/docs/latest/" },
  { name: "Django", url: "https://docs.djangoproject.com/en/stable/" },
];
