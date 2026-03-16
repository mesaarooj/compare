export const SESSION_COOKIE_NAME = 'fincompare-session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
export const AUTH_SECRET =
  process.env.AUTH_SECRET ?? 'replace-this-with-a-long-random-secret';
export const AUTH_PASSWORD_SALT =
  process.env.AUTH_PASSWORD_SALT ?? 'fincompare-demo-salt';
