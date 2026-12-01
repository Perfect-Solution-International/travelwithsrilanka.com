import fs from 'fs';
import path from 'path';

export function getDataPath(filename) {
  return path.join(process.cwd(), 'data', filename);
}

export function readJson(filename, fallback = []) {
  const filePath = getDataPath(filename);
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return fallback;
  }
}

export function writeJson(filename, data) {
  const filePath = getDataPath(filename);
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
