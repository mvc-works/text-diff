import { defineConfig } from 'vite';
import { respoCssPlugin } from './.calcit/modules/respo.calcit/vite-plugin-respo-css.mjs';

// Keep local builds relative; production/PR builds receive their exact COS URL.
export default defineConfig({
  base: process.env.VITE_BASE_URL || './',
  plugins: [respoCssPlugin()],
});
