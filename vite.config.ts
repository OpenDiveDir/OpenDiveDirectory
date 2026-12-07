import {defineConfig} from 'vite';

export default defineConfig({
    base: './',
    ssr: {
        noExternal: ['maplibre-gl'],
    },
    worker: {
        format: "es",
    }
});
