// Lê largura e altura de uma imagem .webp da pasta public, durante o build.
// Serve para a galeria reservar o espaço certo de cada foto (sem "pulos" na tela).
// Se não conseguir ler, devolve null e a página funciona normalmente.
import { openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';

export function getImageSize(relativePath) {
  let fd;
  try {
    const file = join(process.cwd(), 'public', String(relativePath).replace(/^\/+/, ''));
    fd = openSync(file, 'r');
    const buf = Buffer.alloc(32);
    readSync(fd, buf, 0, 32, 0);
    if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;

    const type = buf.toString('ascii', 12, 16);
    if (type === 'VP8 ') {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    }
    if (type === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (type === 'VP8X') {
      return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
    }
    return null;
  } catch {
    return null;
  } finally {
    if (fd !== undefined) closeSync(fd);
  }
}
