import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const outputDir = resolve(process.argv[2] ?? '_site');
const files = [
  'index.html',
  'curriculo.html',
  'manifest.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'script.js',
  'app.js',
  'data.js',
  'ai-cases.js',
  'styles.css'
];
const directories = ['assets'];

function assertPath(path, expectedType) {
  if (!existsSync(path)) {
    throw new Error(`Missing required Pages artifact source: ${path}`);
  }

  const stats = statSync(path);
  if (expectedType === 'file' && !stats.isFile()) {
    throw new Error(`Expected a file for Pages artifact source: ${path}`);
  }

  if (expectedType === 'directory' && !stats.isDirectory()) {
    throw new Error(`Expected a directory for Pages artifact source: ${path}`);
  }
}

rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

for (const file of files) {
  assertPath(file, 'file');
  cpSync(file, join(outputDir, file));
}

for (const directory of directories) {
  assertPath(directory, 'directory');
  const targetDirectory = join(outputDir, directory);
  mkdirSync(targetDirectory, { recursive: true });

  for (const entry of readdirSync(directory)) {
    cpSync(join(directory, entry), join(targetDirectory, entry), { recursive: true });
  }
}

console.log(`Prepared GitHub Pages artifact at ${outputDir}`);
