import { STATIC_PROJECTS } from "@/data/projects";

export interface ApiProject {
  id: number;
  title: string;
  category: string;
  featured_image?: string;
  slug?: string;
  location?: string;
  description?: string;
  gallery_images?: string[];
}

export const fetchProjects = async (): Promise<ApiProject[]> => {
  return STATIC_PROJECTS.filter((p) => p.status === "published");
};
