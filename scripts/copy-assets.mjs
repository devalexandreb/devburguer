import { cpSync, existsSync, mkdirSync } from 'node:fs';

// As fotos já vivem em assets/ na raiz do repositório (versão HTML).
// Copia para dist/assets para o build React servi-las em /assets/*.
if (existsSync('assets')) {
  mkdirSync('dist/assets', { recursive: true });
  cpSync('assets', 'dist/assets', { recursive: true });
}
