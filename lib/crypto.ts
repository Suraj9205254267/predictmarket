export function maskSecret(secret: string): string {
  if (!secret) return "";
  const visible = secret.slice(-4);
  return `****${visible}`;
}

export function encodeSecret(secret: string): string {
  return Buffer.from(secret, "utf8").toString("base64");
}

export function decodeSecret(value: string): string {
  return Buffer.from(value, "base64").toString("utf8");
}
