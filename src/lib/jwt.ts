// src/lib/jwt.ts
//
// The API's POST /auth/login only returns { message, access_token } — no
// user object, and there is no documented GET /auth/me endpoint. The only
// way to know who the logged-in user is (id, email, role) is to decode the
// JWT payload on the client. This does NOT verify the token's signature
// (that's the server's job) — it just reads the claims already inside it.

export interface DecodedToken {
  [key: string]: any;
}

export function decodeJwt(token: string): DecodedToken | null {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}
