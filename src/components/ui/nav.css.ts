import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@nayhoo/ui/theme";

export const nav = homemadeRecipe({
  base: {
    backgroundColor: theme.color.background.surface.default,
    borderBottomWidth: theme.border.width.default,
    borderBottomStyle: theme.border.style.default,
    top: 0,
    width: "100%",
    zIndex: theme.zIndex[4],
    position: "fixed",
  },

  variants: {
    compact: {
      true: {
        borderColor: theme.color.border.default,
      },
      false: {
        borderColor: "transparent",
        paddingBottom: theme.space[2],
        paddingTop: theme.space[2],
      },
    },
  },

  responsiveVariants: ["xs"],

  defaultVariants: {
    compact: false,
  },
});
