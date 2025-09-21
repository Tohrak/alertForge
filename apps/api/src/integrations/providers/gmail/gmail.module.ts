import { Module } from "@nestjs/common";
import { GmailService } from "./gmail.service";
import { GmailController } from "./gmail.controller";
import { PrismaModule } from "../../../../prisma/prisma.module";
@Module({
  imports: [PrismaModule],
  providers: [GmailService],
  controllers: [GmailController],
  exports: [GmailService],
})
export class GmailModule {}
