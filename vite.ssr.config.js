import {defineConfig} from 'vite';
export default defineConfig({build:{ssr:'src/entry-server.jsx',outDir:'.ssr',copyPublicDir:false}});
