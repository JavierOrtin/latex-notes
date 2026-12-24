import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const dataPath = resolve(import.meta.dirname, '../src/assets/index.json');
const errors = [];

function fail(path, message) {
  errors.push(`  - ${path}: ${message}`);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function requiredString(value, path) {
  if (typeof value !== 'string' || value.trim() === '') {
    fail(path, 'debe ser un texto no vacío');
    return false;
  }
  return true;
}

function enumValue(value, allowed, path) {
  if (!allowed.includes(value)) {
    fail(path, `valor no permitido (${JSON.stringify(value)}); usa: ${allowed.join(', ')}`);
  }
}

let data;
try {
  data = JSON.parse(readFileSync(dataPath, 'utf8'));
} catch (error) {
  console.error(`No se puede leer o parsear ${dataPath}: ${error.message}`);
  process.exit(1);
}

if (!isObject(data)) {
  fail('$', 'la raíz debe ser un objeto');
} else if (!Array.isArray(data.subjects)) {
  fail('subjects', 'debe ser una lista');
} else {
  const subjectNames = new Set();
  const pdfPaths = new Set();

  data.subjects.forEach((subject, subjectIndex) => {
    const subjectPath = `subjects[${subjectIndex}]`;
    if (!isObject(subject)) {
      fail(subjectPath, 'debe ser un objeto');
      return;
    }

    const hasName = requiredString(subject.name, `${subjectPath}.name`);
    if (hasName) {
      const normalizedName = subject.name.trim().toLocaleLowerCase('es');
      if (subjectNames.has(normalizedName)) fail(`${subjectPath}.name`, 'asignatura duplicada');
      subjectNames.add(normalizedName);
    }

    if (!Number.isInteger(subject.grade) || subject.grade < 1 || subject.grade > 6) {
      fail(`${subjectPath}.grade`, 'debe ser un entero entre 1 y 6');
    }
    enumValue(subject.semester, [1, 2, 'anual'], `${subjectPath}.semester`);
    enumValue(subject.study, ['math', 'software'], `${subjectPath}.study`);

    if (!Array.isArray(subject.notes) || subject.notes.length === 0) {
      fail(`${subjectPath}.notes`, 'debe ser una lista con al menos un apunte');
      return;
    }

    subject.notes.forEach((note, noteIndex) => {
      const notePath = `${subjectPath}.notes[${noteIndex}]`;
      if (!isObject(note)) {
        fail(notePath, 'debe ser un objeto');
        return;
      }

      requiredString(note.title, `${notePath}.title`);
      requiredString(note.description, `${notePath}.description`);
      enumValue(note.language, ['es', 'en'], `${notePath}.language`);
      enumValue(note.type, ['theory', 'exercises', 'memory'], `${notePath}.type`);

      if (requiredString(note.pdfPath, `${notePath}.pdfPath`)) {
        const path = note.pdfPath;
        if (path.includes('\\')) fail(`${notePath}.pdfPath`, 'usa / como separador, también en Windows');
        if (path.startsWith('/') || /^[a-z]+:/i.test(path) || path.split('/').includes('..')) {
          fail(`${notePath}.pdfPath`, 'debe ser una ruta relativa dentro del sitio');
        }
        if (!/\.pdf$/i.test(path)) fail(`${notePath}.pdfPath`, 'debe apuntar a un archivo .pdf');
        if (pdfPaths.has(path)) fail(`${notePath}.pdfPath`, 'ruta de PDF duplicada');
        pdfPaths.add(path);
      }
    });
  });
}

if (errors.length > 0) {
  console.error(`Validación de index.json fallida (${errors.length} error(es)):\n${errors.join('\n')}`);
  process.exit(1);
}

console.log(`index.json válido: ${data.subjects.length} asignaturas.`);
