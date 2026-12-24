import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';

const projectDir = resolve(import.meta.dirname, '../..');
const dataPath = resolve(import.meta.dirname, '../src/assets/index.json');
const distDir = resolve(import.meta.dirname, '../dist');
const data = JSON.parse(readFileSync(dataPath, 'utf8'));
const copied = new Set();
const missing = [];

for (const subject of data.subjects) {
  for (const note of subject.notes) {
    const relativePath = note.pdfPath;
    const sourcePath = resolve(projectDir, relativePath);
    const destinationPath = resolve(distDir, relativePath);

    if (!sourcePath.startsWith(`${projectDir}${sep}`) || !destinationPath.startsWith(`${distDir}${sep}`)) {
      missing.push(`${relativePath} (ruta fuera del sitio)`);
      continue;
    }
    if (!existsSync(sourcePath)) {
      missing.push(relativePath);
      continue;
    }
    if (copied.has(relativePath)) continue;

    mkdirSync(dirname(destinationPath), { recursive: true });
    copyFileSync(sourcePath, destinationPath);
    copied.add(relativePath);
  }
}

if (missing.length > 0) {
  console.error(`No se pudieron incluir estos PDF:\n${missing.map((path) => `  - ${path}`).join('\n')}`);
  process.exit(1);
}

console.log(`Incluidos ${copied.size} PDF referenciados en index.json.`);
