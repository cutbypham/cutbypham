const baseConfig = require("./tailwind.config.cjs");

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...baseConfig,
  content: [
    "./src/layouts/PostDetails.astro",
    "./src/layouts/AboutLayout.astro",
  ],
  corePlugins: {
    preflight: false,
  },
  plugins: [require("@tailwindcss/typography")],
};
