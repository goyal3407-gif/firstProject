import {COMPANY} from './src/config.js';import {defineConfig} from 'vite';
export default defineConfig({base:COMPANY.deploymentBase,build:{ssr:'src/entry-server.jsx',outDir:'.ssr',copyPublicDir:false}});
