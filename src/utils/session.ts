// UI SHELL: Auth/session stubs — replace with your own auth logic when connecting to your backend

export type StoredSession = {
  accessToken?: string;
  accessTokenExpiresAt?: string;
  refreshToken?: string;
  refreshTokenExpiresAt?: string;
  sessionId?: string;
  role?: string;
  userId?: string;
  email?: string;
  fullName?: string;
};

const MOCK_SESSION: StoredSession = {
  accessToken: 'mock-access-token',
  role: 'tutor',
  userId: 'mock-user-id',
  email: 'tutor@example.com',
  fullName: 'Demo Tutor',
};

// Returns a mock tutor session so all pages/components always render
export function readStoredSession(): StoredSession {
  return MOCK_SESSION;
}

export function writeStoredSession(_session: StoredSession): void {
  // no-op in UI shell
}

export function clearStoredSession(): void {
  // no-op in UI shell
}

export function resetSessionHeartbeat(): void {
  // no-op in UI shell
}

export function subscribeToSession(callback: (session: StoredSession | null) => void): () => void {
  // Immediately call with mock session so components that subscribe show authenticated state
  callback(MOCK_SESSION);
  return () => { };
}

export async function ensureSessionFresh(_session: StoredSession | null): Promise<StoredSession> {
  // UI SHELL: always return mock session — replace with real token refresh logic
  return MOCK_SESSION;
}

export function logoutAndRedirect(_path: string): void {
  // no-op in UI shell
}
