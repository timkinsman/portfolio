import { Project } from "@/features/projects/types/project";

export const projects: Project[] = [
  {
    title: "Homemade Recipes",
    tags: ["React", "TypeScript", "vanilla-extract"],
    description:
      "An extension of @vanilla-extract/recipes that adds responsive variant utilities",
    sourceCodeLink: "https://github.com/timkinsman/homemade-recipes",
  },
  {
    title: "@nayhoo/ui",
    tags: ["Radix Primitives", "React", "TypeScript", "vanilla-extract"],
    description:
      "My component library built with Radix UI, vanilla-extract for styling, and TypeScript",
    sourceCodeLink: "https://ui.nayhoo.com",
  },
  {
    title: "Portfolio",
    tags: ["nayhoo/ui", "Next.js", "TypeScript"],
    description:
      "My portfolio site built with Next.js, @nayhoo/ui and TypeScript :)",
    sourceCodeLink: "https://github.com/timkinsman/portfolio",
  },
];
