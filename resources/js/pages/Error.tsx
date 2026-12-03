interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-obsidian-950 px-6">
            <main className="flex items-center gap-4 text-zinc-500">
                <span className="border-r border-obsidian-700 pr-4 font-serif text-lg text-champagne-300">
                    {error.status}
                </span>
                <p className="text-sm">{error.message}</p>
            </main>
        </div>
    );
}
