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

const EMAIL_PATTERN = /[\p{L}\p{N}._%+-]+@(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}/gu;
const EMAIL_LINK_CLASS =
  'inline-flex min-h-11 items-center font-medium text-primary-ink underline underline-offset-2 hover:text-primary';

export function linkifyEmails(html: string): string {
  let insideAnchor = false;
  return html
    .split(/(<[^>]+>)/g)
    .map((token) => {
      if (token.startsWith('<')) {
        if (/^<a[\s>]/i.test(token)) insideAnchor = true;
        else if (/^<\/a\s*>/i.test(token)) insideAnchor = false;
        return token;
      }
      if (insideAnchor || !token.includes('@')) return token;
      return token.replace(
        EMAIL_PATTERN,
        (email) => `<a class="${EMAIL_LINK_CLASS}" href="mailto:${toAsciiEmail(email)}">${email}</a>`,
      );
    })
    .join('');
}
