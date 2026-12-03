interface Props {
    laravelVersion: string;
}

const docs = 'https://laravel.com/rust/docs';
const repository = 'https://github.com/aghorbani84/Lust';

export default function Welcome({ laravelVersion }: Props) {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-obsidian-950 px-6">
            <Ambience />

            <main className="relative flex flex-col items-center text-center">
                <Mark className="h-16 w-16 drop-shadow-[0_0_24px_rgba(217,185,106,0.25)]" />

                <h1 className="mt-9 bg-linear-to-b from-champagne-100 via-champagne-300 to-champagne-500 bg-clip-text font-serif text-7xl tracking-[0.16em] text-transparent sm:text-8xl">
                    LUST
                </h1>

                <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.42em] text-champagne-400/85">
                    Performance. Elegance. Engineering.
                </p>

                <div className="mt-10 h-px w-44 bg-linear-to-r from-transparent via-champagne-500/60 to-transparent" />

                <a
                    href={docs}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-10 rounded-full border border-obsidian-700 bg-obsidian-900/70 px-5 py-2 text-xs text-zinc-400 transition hover:border-champagne-500/40 hover:text-champagne-200"
                >
                    Built on Laravel Rust <span className="text-champagne-400">v{laravelVersion}</span>
                </a>
            </main>

            <footer className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-5 text-[11px]">
                <a
                    href={docs}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-zinc-500 underline decoration-zinc-600/40 underline-offset-4 transition hover:text-champagne-300 hover:decoration-champagne-500/50"
                >
                    Documentation
                </a>
                <span aria-hidden className="h-3 w-px bg-obsidian-700" />
                <a
                    href={repository}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-zinc-500 underline decoration-zinc-600/40 underline-offset-4 transition hover:text-champagne-300 hover:decoration-champagne-500/50"
                >
                    GitHub
                </a>
            </footer>
        </div>
    );
}

/** The LUST monogram: a champagne "L" engraved on an obsidian tile. */
function Mark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" className={className} role="img" aria-label="LUST">
            <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="14"
                fill="#0E0E16"
                stroke="#D9B96A"
                strokeOpacity="0.45"
                strokeWidth="1.5"
            />
            <path
                d="M24 17v30h18"
                fill="none"
                stroke="#EBD5A0"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/** Ambient champagne glows over the obsidian canvas. */
function Ambience() {
    return (
        <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-22%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-champagne-500/10 blur-[130px]" />
            <div className="absolute bottom-[-32%] left-[8%] h-[28rem] w-[28rem] rounded-full bg-champagne-600/[0.06] blur-[110px]" />
            <div className="absolute right-[4%] top-[30%] h-[22rem] w-[22rem] rounded-full bg-champagne-400/[0.04] blur-[100px]" />
        </div>
    );
}
