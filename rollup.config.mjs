import babel from '@rollup/plugin-babel';
import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';
import terser from '@rollup/plugin-terser';
import { dts } from 'rollup-plugin-dts';
import typescript from 'rollup-plugin-typescript2';

const plugins = ({ declaration = false, minify = false } = {}) => [
  resolve(),
  typescript({
    clean: true,
    tsconfig: 'tsconfig.build.json',
    tsconfigOverride: { compilerOptions: { declaration } },
  }),
  babel({
    babelHelpers: 'bundled',
    extensions: ['.ts', '.js', '.tsx', '.jsx'],
  }),
  ...(minify
    ? [
        replace({
          preventAssignment: true,
          'process.env.NODE_ENV': JSON.stringify('production'),
        }),
      ]
    : []),
  commonjs(),
  ...(minify ? [terser()] : []),
];

const umdOutput = (file) => ({
  name: 'PlaidLink',
  file,
  format: 'umd',
  globals: { react: 'React' },
});

export default [
  {
    input: 'src/index.ts',
    external: ['react'],
    output: [
      { file: 'dist/index.js', format: 'cjs' },
      { file: 'dist/index.mjs', format: 'es' },
    ],
    plugins: plugins({ declaration: true }),
  },
  // Bundled ESM declarations so TypeScript treats the import entry as ESM.
  // The per-file .d.ts output above stays the CommonJS declarations.
  {
    input: 'src/index.ts',
    external: ['react'],
    output: { file: 'dist/index.d.mts', format: 'es' },
    plugins: [dts({ tsconfig: 'tsconfig.build.json' })],
  },
  // UMD build with inline PropTypes
  {
    input: 'src/index.ts',
    external: ['react'],
    output: umdOutput('dist/index.umd.js'),
    plugins: plugins(),
  },
  // Minified UMD Build without PropTypes
  {
    input: 'src/index.ts',
    external: ['react'],
    output: umdOutput('dist/index.umd.min.js'),
    plugins: plugins({ minify: true }),
  },
];
