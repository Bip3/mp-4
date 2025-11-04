import { NextResponse } from "next/server";

const BASE = "https://api.harvardartmuseums.org";

type HarvardObject = {
    id: number;
    title?: string;
    primaryimageurl?: string | null;
    people?: { name?: string }[];
    culture?: string | null;
    dated?: string | null;
    medium?: string | null;
    url?: string;
};

type HarvardResponse = {
    info?: { totalrecords?: number };
    records?: HarvardObject[];
};

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const q = searchParams.get("q")?.trim() || "";
        const size = Math.min(Number(searchParams.get("size") || 24), 50);

        const apikey = process.env.API_KEY;
        if (!apikey) {
            return NextResponse.json({ error: "missing API_KEY" }, { status: 500 });
        }

        const url = new URL(`${BASE}/object`);
        if (q) url.searchParams.set("q", q);
        url.searchParams.set("hasimage", "1");
        url.searchParams.set("size", String(size));
        url.searchParams.set("apikey", apikey);

        const r = await fetch(url.toString(), { cache: "no-store" });
        if (!r.ok) {
            return NextResponse.json({ error: `error ${r.status}` }, { status: 502 });
        }

        const data = (await r.json()) as HarvardResponse;

        return NextResponse.json({
            total: data.info?.totalrecords ?? 0,
            items:
                data.records?.map((x) => ({
                    id: x.id,
                    title: x.title ?? "Untitled",
                    image: x.primaryimageurl ?? null,
                    artist: x.people?.[0]?.name ?? "Unknown",
                    dated: x.dated ?? null,
                    culture: x.culture ?? null,
                    medium: x.medium ?? null,
                    url: x.url ?? null,
                })) ?? [],
        });
    } catch (e: any) {
        return NextResponse.json({ error: "server error" }, { status: 500 });
    }
}
