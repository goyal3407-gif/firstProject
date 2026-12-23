import {defineConfig} from 'vite';
export default defineConfig({base:process.env.BASE_PATH||'/',build:{ssr:'src/entry-server.jsx',outDir:'.ssr',copyPublicDir:false}});
