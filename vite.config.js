import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'vite';
import {resolve} from 'node:path';
const pages=['index','about','services','projects','contact','support','ceilings','gypsum','painting'];
export default defineConfig({plugins:[tailwindcss()],base:'./',build:{rollupOptions:{input:Object.fromEntries(pages.map(p=>[p,resolve(import.meta.dirname,p+'.html')]))}}});
