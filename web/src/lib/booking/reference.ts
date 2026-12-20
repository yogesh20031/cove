// 32 characters, none easily confused (no 0/O, 1/I), and 256 divides evenly by 32 so none is favoured.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function createReference() {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return `CD-${Array.from(bytes, (byte) => ALPHABET.charAt(byte % ALPHABET.length)).join('')}`
}
