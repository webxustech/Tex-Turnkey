export interface StaticProject {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  featured_image: string;
  gallery_images: string[];
  status: "published" | "draft";
  display_order: number;
  created_at: string;
  updated_at: string;
  location: string;
  author_name: string;
}

/**
 * Static project portfolio exported from the production database.
 * Ordered by display_order ASC, created_at DESC.
 * All uploaded images are served as static assets from /uploads/.
 */
export const STATIC_PROJECTS: StaticProject[] = [
  {
    id: 7,
    title: "Al Baleed Resort",
    slug: "al-baleed-resort",
    description:
      "A beachfront retreat in Salalah managed by Anantara, offering private pool villas and authentic Omani hospitality. Interiors use hand-crafted wood, local stone, and cultural patterns for a sense of place. Villas are designed for seclusion, comfort, and understated elegance. The overall aesthetic draws from the region’s heritage.",
    category: "residential",
    featured_image: "/uploads/tti_783c078153aca7e1e7dbb117.jpg",
    gallery_images: [
      "/uploads/tti_4058b1b9557199f8ce5d613d.jpg",
      "/uploads/tti_82c49c9862ca42748bc922ab.jpg",
      "/uploads/tti_ec1e5a1c7563122a4bf37549.jpg",
      "/uploads/tti_f95cc171c68e2da99fe82e47.jpg",
      "/uploads/tti_ed2ce11c1a432539d3e5585e.jpg",
      "/uploads/tti_462313de0f4fd2e6d3251157.jpg",
      "/uploads/tti_ba7f276d626cd2ff1847e593.jpg",
      "/uploads/tti_97b7b830d0e473cf36dee2da.jpg",
      "/uploads/tti_8fb4b7fcda3262c2bc59964d.jpg",
      "/uploads/tti_368d9c8e95eab4d33aa7a360.jpg",
      "/uploads/tti_84850ec661bfe4866cabdcae.jpg",
      "/uploads/tti_f2bb0df887cb433735a61cda.jpg",
    ],
    status: "published",
    display_order: 0,
    created_at: "2026-05-28 02:01:17",
    updated_at: "2026-06-14 12:35:48",
    location: "Salalah, Oman",
    author_name: "Tex & Turnkey Interiors",
  },
  {
    id: 3,
    title: "One Za’abeel One and Only",
    slug: "one-za-abeel-one-and-only",
    description:
      "This luxury urban resort and residential development in the heart of Dubai is famous for “The Link,” the world’s longest cantilevered structure. Combining exclusive hospitality, premium residences, and Michelin-starred dining, it is a symbol of modern Dubai. Elegant marble, precision lighting, and contemporary finishes define its sophisticated aesthetic. Guest areas feel both vibrant and meticulously detailed.",
    category: "hospitality",
    featured_image: "/uploads/tti_207b2f6f5c513e44353a663a.jpg",
    gallery_images: [
      "/uploads/tti_85a2460d1e77a1a99ca7638f.jpg",
      "/uploads/tti_b908878e7024f00a0d626f39.jpg",
      "/uploads/tti_75a1cbe9466bb9b7cd9297c2.jpg",
      "/uploads/tti_93c71d84467b0440a8d622f5.jpg",
      "/uploads/tti_2fa76c8cb3cb770b3071d0db.jpg",
      "/uploads/tti_0afb5385a6ee1694e64824dc.jpg",
      "/uploads/tti_0a5ae8980a97b046f9045ceb.jpg",
      "/uploads/tti_e429e1716e1c533262b7f515.jpg",
      "/uploads/tti_a6232b072b753a06ae35f8eb.jpg",
      "/uploads/tti_92d99ba132513a4fa8722009.jpg",
      "/uploads/tti_a05dfe14c1ab66893506f038.jpg",
      "/uploads/tti_76902fd7fd62c8f52283b58c.jpg",
    ],
    status: "published",
    display_order: 1,
    created_at: "2026-05-27 19:13:36",
    updated_at: "2026-06-14 12:36:22",
    location: "Dubai, U.A.E",
    author_name: "Tex & Turnkey Interiors",
  },
  {
    id: 6,
    title: "Shebara Resort",
    slug: "shebara-resort",
    description:
      "An ultra-luxury eco-resort on Sheybarah Island in Saudi Arabia, accessible only by boat or seaplane. Known for its futuristic stainless-steel spherical villas, the resort offers unmatched seclusion surrounded by coral reefs. Sleek surfaces, modern fittings, and a minimal design language complement its bold exterior. Each villa delivers a sense of openness and uninterrupted sea views.",
    category: "hospitality",
    featured_image: "/uploads/tti_c936afcb3f93e7fd4eb6ce6e.jpg",
    gallery_images: [
      "/uploads/tti_c2b8e4fcb1fc0f5971e2bf76.jpg",
      "/uploads/tti_acf466bb3bafc76fb692c0c8.jpg",
      "/uploads/tti_21e18f6b4d9c22858873c382.jpg",
      "/uploads/tti_cdb50363aae8b376d11ef4be.jpg",
      "/uploads/tti_585c0f4b20db1cf6b2cf48be.jpg",
      "/uploads/tti_8abf4c9d049b5b5c7cd9706b.jpg",
      "/uploads/tti_6647bbf26dd1b40f7ed62484.jpg",
      "/uploads/tti_9afe52a1fdf3ed8217aed609.jpg",
      "/uploads/tti_97c5809aa0a1dd7908fdb740.jpg",
      "/uploads/tti_29876c9c36d189f0faa4d718.jpg",
      "/uploads/tti_5acb53b5337567fdc965d87d.jpg",
      "/uploads/tti_874774c8b686f95366c51ba0.jpg",
    ],
    status: "published",
    display_order: 2,
    created_at: "2026-05-28 01:42:20",
    updated_at: "2026-06-14 12:36:59",
    location: "Red Sea, K.S.A",
    author_name: "Tex & Turnkey Interiors",
  },
  {
    id: 2,
    title: "The Royal Atlantis - Skyline Icon",
    slug: "the-royal-atlantis-skyline-icon",
    description:
      "An ultra-luxury resort and residential landmark on Palm Jumeirah, Royal Atlantis redefines Dubai’s skyline with bold architecture and sky-high infinity pools. Featuring celebrity-chef dining, lavish suites, and unmatched views of the Arabian Gulf, it sets a new benchmark for high-end living and hospitality. Custom-crafted furnishings, curated artwork, and layered textures add richness to every space. The seamless transition between indoor and outdoor areas enhances its resort lifestyle.",
    category: "residential",
    featured_image: "/uploads/tti_0d3d709df3efb30425d35caa.jpg",
    gallery_images: [
      "/uploads/tti_1d1c0bae50d99f289db638b2.jpg",
      "/uploads/tti_cdfd0624ff71df6727355bf0.jpg",
      "/uploads/tti_599429442a5eaf8837b7fbc7.jpg",
      "/uploads/tti_d55606c913cc7a40a5281816.jpg",
      "/uploads/tti_2a6f1099b2be0885b4ac0da4.jpg",
      "/uploads/tti_7b4b12e36c8783ae5b1e9666.jpg",
      "/uploads/tti_c802c70fe376d38fe22ed568.jpg",
      "/uploads/tti_c705f710c111524470321b3b.jpg",
      "/uploads/tti_68431ada26044271b8a7b5f4.jpg",
      "/uploads/tti_41653a68a193c2a3af7aee22.jpg",
      "/uploads/tti_cb28e94d5bdce00f05d1e0bf.jpg",
    ],
    status: "published",
    display_order: 2,
    created_at: "2026-05-27 17:37:58",
    updated_at: "2026-06-14 12:39:25",
    location: "Dubai, U.A.E",
    author_name: "Tex & Turnkey Interiors",
  },
  {
    id: 4,
    title: "Desert Rock Resort",
    slug: "desert-rock-resort",
    description:
      "Nestled in dramatic granite mountains in Saudi Arabia’s Red Sea region, this ultra-luxury eco-resort integrates seamlessly into its rugged environment. Private villas are built directly into the rock formations for maximum privacy. Interiors feature organic materials, earthy palettes, and soft lighting that mirror the terrain. The design creates a tranquil harmony between architecture and nature.",
    category: "hospitality",
    featured_image: "/uploads/tti_1bdfeb40cd0bd139b0edb332.jpg",
    gallery_images: [
      "/uploads/tti_3b92e0657c537aee22b3b1f9.jpg",
      "/uploads/tti_98a0e5aee666ea9da7d3d8b0.jpg",
      "/uploads/tti_6bcb1a147985073c6733220d.jpg",
      "/uploads/tti_1d74654f706966eec57d6133.jpg",
      "/uploads/tti_0abef3de6ba74e967b29dd4e.jpg",
      "/uploads/tti_c8e7e951b00a2a4e0466488d.jpg",
      "/uploads/tti_7dee1c5d5ed09db3e3c3861a.jpg",
      "/uploads/tti_f2ed5e9e12af16d3251e2254.jpg",
      "/uploads/tti_e9457345ae013c9a20537b47.jpg",
      "/uploads/tti_34806c7ca951e300692a7760.jpg",
      "/uploads/tti_5aba3ab5372e7e4741899073.jpg",
      "/uploads/tti_e42d395498cd4fa623ec56a8.jpg",
    ],
    status: "published",
    display_order: 3,
    created_at: "2026-05-27 20:30:14",
    updated_at: "2026-06-14 12:41:24",
    location: "Red Sea, K.S.A",
    author_name: "Tex & Turnkey Interiors",
  },
  {
    id: 8,
    title: "St. Regis Red Sea",
    slug: "st-regis-red-sea",
    description:
      "Located on a private island in Saudi Arabia’s Red Sea Project, this ultra-luxury resort offers secluded beachfront villas, refined service, and pristine waters. The design blends St. Regis sophistication with the natural beauty of the setting. Villas feature soft tones, handcrafted details, and rich textures that create an atmosphere of understated elegance. Every space is designed to feel like a personal retreat.",
    category: "hospitality",
    featured_image: "/uploads/tti_8a6c97fa90b4974d485f8aed.jpg",
    gallery_images: [
      "/uploads/tti_a66c07b7c74025efc9bbf28a.jpg",
      "/uploads/tti_9f6a9d62b79f39a0d34de74a.jpg",
      "/uploads/tti_8177da6ddd8d3a174fca998f.jpg",
      "/uploads/tti_901c15d352c2ca95e2076368.jpg",
      "/uploads/tti_c2c988eeca00155575b4a465.jpg",
      "/uploads/tti_176aa249d39e924fb8ef2bee.jpg",
      "/uploads/tti_05cf2530938f5b0b96b2c42b.jpg",
      "/uploads/tti_dd0babfa173b4b5101adfda0.jpg",
      "/uploads/tti_020c93f645aa59d0758ac225.jpg",
      "/uploads/tti_97f5f2863394873414f55bb0.jpg",
      "/uploads/tti_85db574664dac1a798025760.jpg",
      "/uploads/tti_26f4c1f6ea184075c23f258a.jpg",
    ],
    status: "published",
    display_order: 6,
    created_at: "2026-05-28 02:49:58",
    updated_at: "2026-05-28 02:49:58",
    location: "Red Sea, K.S.A",
    author_name: "Tex & Turnkey Interiors",
  },
];

export function getProjectBySlug(slug: string): StaticProject | undefined {
  return STATIC_PROJECTS.find((p) => p.slug === slug);
}
