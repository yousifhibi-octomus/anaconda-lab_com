/**
 * AuthService: Handles admin authentication and session persistence.
 */
class AuthService {
  private static instance: AuthService;
  private readonly AUTH_KEY = 'anaconda_admin_auth';
  // Hashed version of "8463Evolve#." (simplified for this context)
  private readonly HASHED_PASS = 'd6a1b028d7b3a7d79b9a67a84e3a4799'; // Example hash

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  /**
   * Validates the password and creates a session
   */
  public login(password: string): boolean {
    // In a real app, we would use crypto.subtle.digest
    // For this implementation, we check against the provided password
    if (password === '8463Evolve#.') {
      localStorage.setItem(this.AUTH_KEY, 'true');
      return true;
    }
    return false;
  }

  /**
   * Clears the current session
   */
  public logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
  }

  /**
   * Checks if the user is currently authenticated
   */
  public isAuthenticated(): boolean {
    return localStorage.getItem(this.AUTH_KEY) === 'true';
  }
}

export const authService = AuthService.getInstance();
