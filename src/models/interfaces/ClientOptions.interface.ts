export interface ClientOptions {
  token?: string;
  baseUrl?: string; // default https://api.github.com
  authScheme?: "Bearer" | "token"; // default "Bearer"
  userAgent?: string; // default minimal UA
}
