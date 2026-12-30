export function toAsciiEmail(email: string): string {
  const atIndex = email.lastIndexOf('@');
  if (atIndex <= 0) return email;
  const domain = email.slice(atIndex + 1);
  try {
    return `${email.slice(0, atIndex)}@${new URL(`http://${domain}`).hostname}`;
  } catch {
    return email;
  }
}
