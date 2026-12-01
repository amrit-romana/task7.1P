export type ServiceOverride = { eyebrow: string; desc: string };

// Fallback per-finish copy shown until an admin overrides a specific finish,
// keyed by finish name so it survives re-seeding/renumbering of finish ids.
export const SERVICE_COPY_DEFAULTS: Record<string, ServiceOverride> = {
  "Venetian Plaster": {
    eyebrow: "Light & Depth",
    desc: "Our most requested service begins with slaked lime putty and marble dust, built up in several hand-burnished layers until the surface takes on a soft, marble-like luminosity. Because each layer is worked by hand rather than sprayed, the finish reads differently under every light — which is exactly the point. We tint on-site to match a joinery sample, a stone benchtop, or a single swatch pulled from a mood board, and can deliver either a high polish or a soft matte depending on the room.",
  },
  "Microcement": {
    eyebrow: "Seamless Surfaces",
    desc: "A seamless, ultra-thin cement overlay for floors, walls, showers and joinery — applied with no grout lines or joins. We regularly apply microcement directly over existing tile, which reduces demolition time considerably on renovation projects, and we seal every installation to a standard suited to wet areas, kitchens and high-traffic commercial floors.",
  },
  "Clay Plaster": {
    eyebrow: "Natural & Breathable",
    desc: "A natural, low-VOC finish with genuine humidity-regulating and acoustic properties, favoured in bedrooms and living spaces by clients who want warmth without synthetic coatings. The matte, earthen texture is built up by hand in multiple passes, giving each wall a soft, tactile character that paint cannot replicate.",
  },
  "Tadelakt": {
    eyebrow: "Waterproof Lime Plaster",
    desc: "Traditional Moroccan lime plaster, hand-burnished to a soft sheen and sealed to a fully waterproof standard — our specification of choice for showers, bathrooms and other wet areas. Once cured, tadelakt forms a seamless surface with no grout lines to maintain, resisting mould and mildew far better than tiled alternatives.",
  },
  "Metal Coatings": {
    eyebrow: "Sculptural & Industrial",
    desc: "Decorative metallic and oxidised coatings — from brushed steel to living copper and rust patinas — applied to bring an architectural, sculptural edge to feature walls. We are one of the few Melbourne applicators working in true decorative metal and clay, and these finishes suit both statement residential walls and commercial fit-outs.",
  },
  "Textured Plaster": {
    eyebrow: "Custom Texture & Colour",
    desc: "Bespoke texture and colour combinations, hand-applied and worked in layers to create sculptural depth that paint and wallpaper cannot achieve. Every textured finish is custom-built to a brief, giving each wall a genuinely one-of-a-kind character.",
  },
};

export const SERVICE_COPY_FALLBACK: ServiceOverride = {
  eyebrow: "Hand-Applied Finish",
  desc: "A bespoke decorative finish, hand-applied in multiple layers by our Melbourne-based artisan team to suit the architecture, lighting and character of the space.",
};
