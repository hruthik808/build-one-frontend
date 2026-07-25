type JwtClaims = { name?: string; given_name?: string; preferred_username?: string; sub?: string };

function decodeClaims(token: string): JwtClaims {
  try { return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) as JwtClaims; } catch { return {}; }
}

export function firstName(value?: string) {
  const name = value?.trim() || 'User';
  return name.split(/\s+/)[0] || 'User';
}

export function rememberSession(token: string, fallbackEmail: string, registeredName?: string) {
  const claims = decodeClaims(token);
  const identity = registeredName || claims.given_name || claims.name || claims.preferred_username || claims.sub || fallbackEmail.split('@')[0];
  localStorage.setItem('jwt', token);
  localStorage.setItem('wilcon-user-name', firstName(identity));
  localStorage.setItem('wilcon-user-email', fallbackEmail);
}

export function currentUserName() { return localStorage.getItem('wilcon-user-name') || 'User'; }
export function clearSession() { localStorage.removeItem('jwt'); localStorage.removeItem('wilcon-user-name'); localStorage.removeItem('wilcon-user-email'); }
