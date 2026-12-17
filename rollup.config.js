import babel from 'rollup-plugin-babel';
import commonjs from 'rollup-plugin-commonjs';
import resolve from 'rollup-plugin-node-resolve';
import { terser } from 'rollup-plugin-terser';
import replace from 'rollup-plugin-replace';
import typescript from 'rollup-plugin-typescript2';
import pkg from './package.json';

export default [
  {
    input: 'src/index.ts',
    external: ['react'],
    output: [
      { file: pkg.main, format: 'cjs' },
      { file: pkg.module, format: 'es' },
    ],
    plugins: [
      resolve(),
      typescript({ clean: true, tsconfig: 'tsconfig.build.json' }),
      babel({
        extensions: ['.ts', '.js', '.tsx', '.jsx'],
      }),
      commonjs(),
    ],
  },
  // UMD build with inline PropTypes
  {
    input: 'src/index.ts',
    external: ['react'],
    output: [
      {
        name: 'PlaidLink',
        file: 'dist/index.umd.js',
        format: 'umd',
        globals: {
          react: 'React',
        },
      },
    ],
    plugins: [
      resolve(),
      typescript({
        tsconfig: 'tsconfig.build.json',
        tsconfigOverride: { compilerOptions: { declaration: false } },
      }),
      babel({
        extensions: ['.ts', '.js', '.tsx', '.jsx'],
      }),
      commonjs(),
    ],
  },
  // Minified UMD Build without PropTypes
  {
    input: 'src/index.ts',
    external: ['react'],
    output: [
      {
        name: 'PlaidLink',
        file: 'dist/index.umd.min.js',
        format: 'umd',
        globals: {
          react: 'React',
        },
      },
    ],
    plugins: [
      resolve(),
      typescript({
        tsconfig: 'tsconfig.build.json',
        tsconfigOverride: { compilerOptions: { declaration: false } },
      }),
      babel({
        extensions: ['.ts', '.js', '.tsx', '.jsx'],
      }),
      replace({ 'process.env.NODE_ENV': JSON.stringify('production') }),
      commonjs(),
      terser(),
    ],
  },
];
