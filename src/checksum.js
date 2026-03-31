// checksum.js — CRC32, Adler32, Fletcher16

// CRC32 lookup table
const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
  CRC32_TABLE[i] = c;
}

export function crc32(data) {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

export function crc32hex(data) { return crc32(data).toString(16).padStart(8, '0'); }

export function adler32(data) {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  let a = 1, b = 0;
  const MOD = 65521;
  for (let i = 0; i < bytes.length; i++) { a = (a + bytes[i]) % MOD; b = (b + a) % MOD; }
  return ((b << 16) | a) >>> 0;
}

export function fletcher16(data) {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  let sum1 = 0, sum2 = 0;
  for (let i = 0; i < bytes.length; i++) { sum1 = (sum1 + bytes[i]) % 255; sum2 = (sum2 + sum1) % 255; }
  return (sum2 << 8) | sum1;
}

// Verify checksum
export function verify(data, expected, algorithm = 'crc32') {
  const fns = { crc32, adler32, fletcher16 };
  return fns[algorithm](data) === expected;
}
