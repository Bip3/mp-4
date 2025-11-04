"use client";

import { useEffect, useState } from "react";

type Item = {
    id: number;
    title: string;
    image: string | null;
    artist: string;
    dated: string | null;
    culture: string | null;
    medium: string | null;
    url: string | null;
};

export default function HomePage() {
    const [q, setQ] = useState("");
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState<string | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [total, setTotal] = useState<number | null>(null);

    async function doSearch(query: string) {
        setLoading(true);
        setErr(null);
        try {
            const r = await fetch(`/api/harvard?q=${encodeURIComponent(query)}&size=24`);
            const j = await r.json();
            if (!r.ok) throw new Error(j?.error || `failed (${r.status})`);
            setItems(j.items || []);
            setTotal(j.total ?? null);
        } catch (e: any) {
            setErr(e.message || "something went wrong");
            setItems([]);
            setTotal(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { doSearch("cats"); }, []);

    function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        doSearch(q || "cats");
    }

    return (
        <main className="min-h-screen p-4 max-w-5xl mx-auto">
            <h1 className="text-2xl font-semibold mb-2">Harvard Art Museums – quick search</h1>
            <p className="text-sm text-gray-600 mb-4">
                Type something. Results shown 24 at a time.
            </p>

            <form onSubmit={onSubmit} className="flex gap-2 mb-4">
                <input
                    className="flex-1 rounded border px-3 py-2"
                    placeholder="search term"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    aria-label="Search"
                />
                <button className="rounded border px-4 py-2" disabled={loading} type="submit">
                    {loading ? "..." : "Search"}
                </button>
            </form>

            {err && (
                <div className="mb-4 rounded border border-red-300 bg-red-50 p-2 text-sm">
                    {err.includes("429") ? "rate limited, try again later" : err}
                </div>
            )}

            {!loading && total !== null && (
                <div className="text-sm text-gray-700 mb-3">
                    total matches: {total} (showing up to 24)
                </div>
            )}

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                {items.map((it) => (
                    <div key={it.id} className="rounded border bg-white overflow-hidden">
                        <div className="aspect-[4/3] bg-gray-100 flex items-center justify-center">
                            {it.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={it.image} alt={it.title} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                                <span className="text-xs text-gray-500 p-2">no image</span>
                            )}
                        </div>
                        <div className="p-3">
                            <div className="font-medium text-sm mb-1">{it.title || "Untitled"}</div>
                            <div className="text-xs text-gray-700">{it.artist}</div>
                            <div className="text-[11px] text-gray-500">
                                {[it.dated, it.culture, it.medium].filter(Boolean).join(" • ")}
                            </div>
                            {it.url && (
                                <a
                                    className="inline-block mt-2 text-xs underline"
                                    href={it.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    more info
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-[11px] text-gray-500 mt-6">
                note: sometimes the API returns stuff without images; i’m just skipping most of that for now.
            </div>
        </main>
    );
}
