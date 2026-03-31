import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { crc32, crc32hex, adler32, fletcher16, verify } from '../src/index.js';

describe('CRC32', () => {
  it('should compute known CRC32', () => {
    // "123456789" → 0xCBF43926
    assert.equal(crc32('123456789'), 0xCBF43926);
  });
  it('should handle empty string', () => assert.equal(crc32(''), 0));
  it('should produce hex', () => assert.equal(crc32hex('123456789'), 'cbf43926'));
  it('should handle Uint8Array', () => assert.equal(crc32(new Uint8Array([0x31, 0x32, 0x33])), crc32('123')));
});

describe('Adler32', () => {
  it('should compute known Adler32', () => {
    // "Wikipedia" → 0x11E60398
    assert.equal(adler32('Wikipedia'), 0x11E60398);
  });
  it('should handle empty', () => assert.equal(adler32(''), 1));
});

describe('Fletcher16', () => {
  it('should compute checksum', () => {
    const result = fletcher16('hello');
    assert.ok(typeof result === 'number');
    assert.ok(result > 0);
  });
  it('should differ for different data', () => {
    assert.notEqual(fletcher16('hello'), fletcher16('world'));
  });
  it('should be deterministic', () => {
    assert.equal(fletcher16('test'), fletcher16('test'));
  });
});

describe('Verify', () => {
  it('should verify CRC32', () => {
    assert.ok(verify('123456789', 0xCBF43926, 'crc32'));
    assert.ok(!verify('123456789', 0, 'crc32'));
  });
  it('should verify Adler32', () => {
    assert.ok(verify('Wikipedia', 0x11E60398, 'adler32'));
  });
});
