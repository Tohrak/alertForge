import { Module } from "@nestjs/common";
import { XService } from "./x.service";
import { XController } from "./x.controller";
import { PrismaModule } from "../../../../prisma/prisma.module";
@Module({
  imports: [PrismaModule],
  providers: [XService],
  controllers: [XController],
  exports: [XService],
})
export class XModule {}
