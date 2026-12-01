import { useEffect, useState } from "react";

import { Cursor } from "../components/Cursor";
import { profile } from "../content";
import { formatDate, posts } from "./posts";

/** Posts live at /blog/#<slug>, so the whole blog is one static page that works on GitHub Pages. */
function useSlug() {
    const read = () => decodeURIComponent(window.location.hash.slice(1));
    const [slug, setSlug] = useState(read);
    useEffect(() => {
        const on = () => {
            setSlug(read());
            window.scrollTo(0, 0);
        };
        window.addEventListener("hashchange", on);
        return () => window.removeEventListener("hashchange", on);
    }, []);
    return slug;
}

type GoatCounter = { count?: (vars: { path: string; title?: string }) => void };

/** Records a page view in GoatCounter, waiting a little for its async script to load. */
function countView(path: string, title: string, tries = 20) {
    const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
    if (gc?.count) gc.count({ path, title });
    else if (tries > 0) setTimeout(() => countView(path, title, tries - 1), 250);
}

export function Blog() {
    const slug = useSlug();
    const post = posts.find((p) => p.slug === slug);

    useEffect(() => {
        document.title = post ? `${post.title} · ${profile.name}` : `Blog · ${profile.name}`;
        // count each post as its own page, e.g. /blog/hello-world
        countView(post ? `/blog/${post.slug}` : "/blog/", document.title);
    }, [post]);

    return (
        <>
            <Cursor />
            <nav className="nav">
                <a className="nav-logo" href="/" aria-label="Back to the main site">
                    VS
                </a>
                <div className="nav-links">
                    <a href="/">home</a>
                    <a href="/blog/">blog</a>
                    {profile.resume && (
                        <a href={profile.resume} target="_blank" rel="noreferrer">
                            resume
                        </a>
                    )}
                </div>
            </nav>

            <main className="blog">
                {post ? (
                    <article className="post">
                        <a className="label blog-back" href="#">
                            ← all posts
                        </a>
                        <div className="label">{formatDate(post.date)}</div>
                        <h1 className="display post-title">{post.title}</h1>
                        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
                    </article>
                ) : (
                    <>
                        <div className="label">{"// blog"}</div>
                        <h1 className="display section-title blog-title">
                            writing<span className="dot">.</span>
                            <span className="sticker coral blog-beta">beta · trying this out</span>
                        </h1>
                        <p className="blog-intro">
                            I'm trying out writing: experiences and lessons that might help someone later on.
                            Expect rough edges and no fixed schedule.
                        </p>
                        {posts.length === 0 ? (
                            <p className="label">nothing here yet. soon.</p>
                        ) : (
                            <ul className="post-list">
                                {posts.map((p) => (
                                    <li key={p.slug}>
                                        <a href={`#${p.slug}`} className="post-row">
                                            <span className="label">{formatDate(p.date)}</span>
                                            <span className="post-row-title display">{p.title}</span>
                                            {p.summary && <span className="post-row-summary">{p.summary}</span>}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {slug && <p className="label">couldn't find a post called "{slug}".</p>}
                    </>
                )}
            </main>

            <footer className="footer blog-footer">
                <span>
                    © {new Date().getFullYear()} {profile.name}
                </span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </footer>
        </>
    );
}
