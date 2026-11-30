import { fileURLToPath } from "node:url";

export const managerEntries = (
  entries = [],
  // `renderTarget: "tab"` is accepted but ignored: Storybook 11 has no tab addons.
  _options: { renderTarget?: "tab" | "panel" } = {},
) => {
  return [
    ...entries,
    fileURLToPath(
      import.meta.resolve("@storybook/addon-designs/register-panel"),
    ),
  ];
};

export const optimizeViteDeps = (deps: string[]) => {
  return [
    ...deps,
    "@storybook/addon-designs/blocks",
    "storybook/internal/components",
  ];
};
