const toHex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

export function makeSecretKey(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(32)));
}

export async function signMoveTitle(secret: string, title: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(title));
  return toHex(new Uint8Array(sig));
}