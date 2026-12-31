export type Graphic = {
    title: string;
    kind: string;
    year: string;
    bg: string;
    fg: string;
    /** Real artwork, e.g. '/images/graphics/poster-01.webp'. Falls back to a placeholder frame. */
    image?: string;
    /** Optional collection/folder name. Items sharing a group are shown together. */
    group?: string;
    /** Mark as the cover image for its group. */
    cover?: boolean;
};

/** Placeholders: replace titles/years and add `image` paths for your real work. */
export const GRAPHICS: readonly Graphic[] = [
    { title: "Beyond Gravity", kind: "Poster", year: "2026", bg: "#f3f1e9", fg: "#101112", image: "/images/graphics-card/01-poster.webp", group: "Featured Graphics", cover: true },
    { title: "Cà Phê Sữa Đá", kind: "Social media", year: "2026", bg: "#fff2d3", fg: "#20389a", image: "/images/graphics-card/02-social-post.webp", group: "Featured Graphics" },
    { title: "NIXS — Stacked N", kind: "Branding", year: "2026", bg: "#0f0f0f", fg: "#ffffff", image: "/images/graphics-card/03-logo-mark.webp", group: "Featured Graphics" },
    { title: "Last Train", kind: "Photo edit", year: "2026", bg: "#111921", fg: "#f5efe6", image: "/images/graphics-card/04-photo-edit.webp", group: "Featured Graphics" },
    { title: "Phase Shift", kind: "Event banner", year: "2026", bg: "#ceff29", fg: "#111210", image: "/images/graphics-card/05-event-banner.webp", group: "Featured Graphics" },

    // Karots Bands
    { title: "Karots Logo", kind: "Branding", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/karots-bands/karots-logo.webp", group: "Karots Bands", cover: true },
    { title: "Karots Mobile Wallpaper", kind: "Wallpaper", year: "2025", bg: "#1a1a1a", fg: "#efebe3", image: "/images/gallery/karots-bands/karots-mobile-wallpaper.webp", group: "Karots Bands" },

    // Mindful
    { title: "Mindful Logo", kind: "Branding", year: "2025", bg: "#efebe3", fg: "#0f2f2c", image: "/images/gallery/mindful/mindful-logo.webp", group: "Mindful", cover: true },

    // Minecraft
    { title: "HUD In-Game", kind: "UI", year: "2024", bg: "#2b2b2e", fg: "#efebe3", image: "/images/gallery/minecraft/hud-ingame.webp", group: "Minecraft", cover: true },
    { title: "Inventory In-Game", kind: "UI", year: "2024", bg: "#2b2b2e", fg: "#efebe3", image: "/images/gallery/minecraft/inventory-ingame.webp", group: "Minecraft" },
    { title: "Party In-Game", kind: "UI", year: "2024", bg: "#2b2b2e", fg: "#efebe3", image: "/images/gallery/minecraft/party-ingame.webp", group: "Minecraft" },
    { title: "HUD", kind: "UI", year: "2024", bg: "#1a1a1a", fg: "#efebe3", image: "/images/gallery/minecraft/hud.webp", group: "Minecraft" },
    { title: "Party", kind: "UI", year: "2024", bg: "#1a1a1a", fg: "#efebe3", image: "/images/gallery/minecraft/party.webp", group: "Minecraft" },
    { title: "Bottom ESC", kind: "UI", year: "2024", bg: "#1a1a1a", fg: "#efebe3", image: "/images/gallery/minecraft/bottom_esc.webp", group: "Minecraft" },
    { title: "Void Bag", kind: "UI", year: "2024", bg: "#1a1a1a", fg: "#efebe3", image: "/images/gallery/minecraft/void_bag.webp", group: "Minecraft" },
    { title: "Tag Ranks", kind: "UI", year: "2024", bg: "#1a1a1a", fg: "#efebe3", image: "/images/gallery/minecraft/tag-ranks.webp", group: "Minecraft" },

    // My Works
    { title: "Logo", kind: "Branding", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/my-works/logo.webp", group: "My Works", cover: true },
    { title: "Social Media Banner", kind: "Social media", year: "2025", bg: "#0f2f2c", fg: "#efebe3", image: "/images/gallery/my-works/social-media-banner.webp", group: "My Works" },

    // Steam Art
    { title: "Furina", kind: "Steam art", year: "2024", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/steam-art/furina.gif", group: "Steam Art", cover: true },
    { title: "Lucia Animated", kind: "Steam art", year: "2024", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/steam-art/lucia-animated.gif", group: "Steam Art" },
    { title: "Lucia", kind: "Steam art", year: "2024", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/steam-art/lucia.gif", group: "Steam Art" },
    { title: "Noelle", kind: "Steam art", year: "2024", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/steam-art/noelle.webp", group: "Steam Art" },

    // T-Shirt
    { title: "First T-Shirt Design", kind: "Apparel", year: "2025", bg: "#efebe3", fg: "#0b0b0c", image: "/images/gallery/t-shirt/first-t-shirt-design.webp", group: "T-Shirt", cover: true },

    // Soul Knight
    { title: "Boss Time Spawn 12hrs", kind: "Infographic", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/soul-knight/Boss Time Spawn 12hrs format copy.webp", group: "Soul Knight", cover: true },
    { title: "Cards Time Spawns", kind: "Infographic", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/soul-knight/Cards Time Spawns copy.webp", group: "Soul Knight" },
    { title: "Debuffs", kind: "Infographic", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/soul-knight/Debuffs copy.webp", group: "Soul Knight" },
    { title: "Fate Farm", kind: "Infographic", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/soul-knight/Fate Farm copy.webp", group: "Soul Knight" },
    { title: "Fixed Boons Modifier", kind: "Infographic", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/soul-knight/Fixed Boons Modifier copy.webp", group: "Soul Knight" },
    { title: "Pets Favorite", kind: "Infographic", year: "2025", bg: "#0b0b0c", fg: "#efebe3", image: "/images/gallery/soul-knight/Pets Favorite copy.webp", group: "Soul Knight" },
];
