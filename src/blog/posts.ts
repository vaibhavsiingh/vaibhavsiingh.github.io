import { marked } from "marked";

export type Post = { slug: string; title: string; date: string; summary: string; html: string };

// every .md file in src/posts becomes a post; its file name is the slug
const files = import.meta.glob("../posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<
    string,
    string
>;

function parse(path: string, raw: string): Post {
    const slug = path.split("/").pop()!.replace(/\.md$/, "");
    const meta: Record<string, string> = {};
    let body = raw;
    const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/);
    if (fm) {
        body = raw.slice(fm[0].length);
        for (const line of fm[1].split("\n")) {
            const i = line.indexOf(":");
            if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
        }
    }
    return {
        slug,
        title: meta.title ?? slug,
        date: meta.date ?? "",
        summary: meta.summary ?? "",
        html: marked.parse(body, { async: false }),
    };
}

export const posts: Post[] = Object.entries(files)
    .map(([path, raw]) => parse(path, raw))
    .sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (d: string) =>
    d ? new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
