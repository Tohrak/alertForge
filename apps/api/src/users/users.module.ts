import { Module } from "@nestjs/common";
import { UsersService } from "./users.service";
import { UsersController } from "./users.controller";
import { UsersSecureController } from "src/users-supabase/users-secure.controller";

@Module({
  controllers: [UsersController, UsersSecureController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}