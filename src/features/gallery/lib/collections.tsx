import { GRAPHICS } from "#/features/landing-page/constants/graphics";

export type Graphic = (typeof GRAPHICS)[number] & {
    /** Folder / parent name. Pieces sharing a value live in one collection. Falls back to the title (a collection of one). */
    group?: string;
    /** Mark one piece per group as the cover. Defaults to the first piece of the group. */
    cover?: boolean;
};

export type Collection = {
    key: string;
    title: string;
    cover: Graphic;
    /** every piece in the group, cover first */
    items: Graphic[];
};

/** Groups GRAPHICS by `group`, keeping the order in which each group first appears. */
export function buildCollections(list: readonly Graphic[]): Collection[] {
    const map = new Map<string, Graphic[]>();
    for (const g of list) {
        const key = g.group ?? g.title;
        const bucket = map.get(key);
        if (bucket) bucket.push(g);
        else map.set(key, [g]);
    }
    return Array.from(map, ([key, items]) => {
        const cover = items.find((g) => g.cover) ?? items[0];
        return { key, title: key, cover, items: [cover, ...items.filter((g) => g !== cover)] };
    });
}

export const COLLECTIONS = buildCollections(GRAPHICS);
