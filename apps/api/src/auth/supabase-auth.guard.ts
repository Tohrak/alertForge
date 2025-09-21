import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { createRemoteJWKSet, jwtVerify } from "jose";

const jwksCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function getJwks(jwksUrl: string) {
  if (!jwksCache.has(jwksUrl)) {
    jwksCache.set(jwksUrl, createRemoteJWKSet(new URL(jwksUrl)));
  }
  return jwksCache.get(jwksUrl)!;
}

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  private jwks = getJwks(process.env.SUPABASE_JWKS_URL!);

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request & { user?: any }>();
    const auth = req.headers["authorization"];
    if (!auth || !auth.startsWith("Bearer ")) throw new UnauthorizedException("Missing token");
    const token = auth.slice(7);

    try {
      const { payload } = await jwtVerify(token, this.jwks, {
        // aud/iss checks optionnels — Supabase met "authenticated" en aud par défaut
        // audience: "authenticated",
      });
      (req as any).user = payload; // sub, email, role, etc.
      return true;
    } catch (e) {
      throw new UnauthorizedException("Invalid token");
    }
  }
}
