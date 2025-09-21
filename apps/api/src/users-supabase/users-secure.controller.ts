import { UseGuards, Get, Controller } from "@nestjs/common";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard";
import { AuthUser } from "../auth/user.decorator";

@UseGuards(SupabaseAuthGuard)
@Controller("users-secure")
export class UsersSecureController {
  @Get("me")
  me(@AuthUser() user: any) {
    return { sub: user.sub, email: user.email, role: user.role };
  }
}
