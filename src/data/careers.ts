export interface StaticCareer {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string;
  image_url: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

/**
 * Static open career roles exported from the production database.
 */
export const STATIC_CAREERS: StaticCareer[] = [
  {
    id: 1,
    title: "Business Development Manager",
    department: "Management",
    location: "Saudi Arabia",
    type: "Full-Time",
    description:
      "A Leading interior fit-out and FF&E specialist delivering high-quality solutions for hospitality, luxury residential, and commercial projects. Known for our craftsmanship, technical expertise, and strong client relationships, prestigious brands, consultants, and developers across the SAUDI ARABIA.\n\nRole Overview:\n\nWe are seeking an experienced Business Development Manager – FF&E with a strong sales and business background.\nThe role focuses on driving new business, managing key clients, and supporting FF&E projects from concept through execution.\n\nKey Responsibilities:\n* Identify and secure new FF&E and interior fit-out opportunities\n* Build and maintain strong relationships with clients, consultants, designers, and contractors\n* Lead sales presentations, proposals, and commercial negotiations",
    requirements:
      "5+ years’ experience in FF&E / interior fit-out business development or sales.\nStrong understanding of interior design, furniture layouts, materials.\n[Fluent in English & Arabic (Required)]\n[Experience: Sales in FF&E 5 years (Required)]",
    image_url: "/uploads/tti_e13188c955c0840e42f12b53.jpg",
    is_active: true,
    display_order: 0,
    created_at: "2026-06-15 07:37:27",
  },
];
