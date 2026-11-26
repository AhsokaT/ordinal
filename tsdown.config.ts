import { defineConfig } from 'tsdown';

const shared = {
    entry: ['src/**/*'],
    clean: true,
    dts: true,
};

export default defineConfig([
    {
        ...shared,
        format: ['esm'],
        outDir: 'dist/esm',
    },
    {
        ...shared,
        format: ['cjs'],
        outDir: 'dist/cjs',
    },
]);
