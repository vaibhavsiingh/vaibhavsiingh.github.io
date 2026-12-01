const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

// one running animation per element, so starting a scramble on one row never
// cancels another row halfway and leaves it stuck scrambled
const frames = new WeakMap<HTMLElement, number>();

/** Hook returning a function that scrambles an element's text and decodes it back. */
export function useScramble() {
    return (el: HTMLElement | null, text: string) => {
        if (!el) return;
        cancelAnimationFrame(frames.get(el) ?? 0);
        let i = 0;
        const total = text.length;
        const step = () => {
            i += Math.max(1, total / 24);
            el.textContent = text
                .split("")
                .map((ch, k) => (k < i || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
                .join("");
            if (i < total) frames.set(el, requestAnimationFrame(step));
            else frames.delete(el);
        };
        step();
    };
}
