import path from 'node:path';

import { CopyRspackPlugin, HtmlRspackPlugin } from '@rspack/core';

// The browsers the site is made for.
const targets = '>0.2%, not dead, not op_mini all';

const site = {
  name: 'site',
  entry: './src/index.tsx',
  output: {
    path: path.resolve('build'),
    publicPath: '/',
    filename: 'static/js/[name].[contenthash:8].js',
    cssFilename: 'static/css/[name].[contenthash:8].css',
    assetModuleFilename: 'static/media/[name].[contenthash:8][ext]',
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.scss'],
    alias: {
      '@components': path.resolve('src/components'),
      '@store': path.resolve('src/store'),
      '@type': path.resolve('src/types'),
      '@use': path.resolve('src/use'),
    },
  },
  experiments: { css: true },
  module: {
    // The styles name files of public by their address, they are not to be built in.
    parser: { 'css/auto': { url: false } },
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: { syntax: 'typescript', tsx: true },
            transform: { react: { runtime: 'automatic' } },
          },
          env: { targets },
        },
      },
      { test: /\.css$/, type: 'css/auto' },
      {
        test: /\.scss$/,
        type: 'css/auto',
        use: [
          { loader: 'builtin:lightningcss-loader', options: { targets: targets.split(', ') } },
          { loader: 'sass-loader', options: { sassOptions: { silenceDeprecations: ['import', 'global-builtin', 'if-function'] } } },
        ],
      },
    ],
  },
  plugins: [
    new HtmlRspackPlugin({ template: './public/index.html' }),
    new CopyRspackPlugin({ patterns: [{ from: 'public', globOptions: { ignore: ['**/index.html', '**/.DS_Store', '**/sw.js', '**/workbox-*.js'] } }] }),
  ],
  devServer: { port: 3000, historyApiFallback: true },
};

// The same page for Node.js: postbuild.mjs takes its ready HTML from here.
const page = {
  name: 'page',
  target: 'node',
  entry: './src/prerender.tsx',
  output: { path: path.resolve('node_modules/.cache/page'), filename: 'page.cjs', library: { type: 'commonjs2' } },
  resolve: site.resolve,
  module: site.module,
};

export default [site, page];
