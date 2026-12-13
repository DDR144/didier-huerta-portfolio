#!/usr/bin/env node
// Aviso de configuración del formulario de contacto durante el despliegue.
//
// No bloquea el build a propósito: el sitio debe publicarse aunque el formulario
// esté sin configurar. Solo avisa, con nombres de variables y nunca con valores.
//
// En local no se ejecuta el aviso porque las variables viven en tu archivo de
// entorno local; en Vercel llegan desde el panel del proyecto.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

if (process.env.VERCEL !== '1') {
  process.exit(0);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { requiredEnv } = JSON.parse(readFileSync(join(root, 'contact.config.json'), 'utf8'));
const missing = requiredEnv.filter((key) => !process.env[key]?.trim());

if (missing.length > 0) {
  const line = '─'.repeat(64);
  console.warn(`\n${line}`);
  console.warn('AVISO: el formulario de contacto quedará desactivado.');
  console.warn(`Faltan estas variables en el proyecto de Vercel: ${missing.join(', ')}`);
  console.warn('El resto del sitio se publica igual. Revisa Configuración › Variables.');
  console.warn(`${line}\n`);
}

process.exit(0);
