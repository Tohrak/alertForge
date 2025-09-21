import { Module } from "@nestjs/common";
import { IntegrationsController } from "./integrations.controller";
import { IntegrationsService } from "./integrations.service";
import { MessageMapperService } from "./common/message-mapper.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { InstagramModule } from "./providers/instagram/instagram.module";
import { MessengerModule } from "./providers/messenger/messenger.module";
import { GmailModule } from "./providers/gmail/gmail.module";
import { TelegramModule } from "./providers/telegram/telegram.module";
import { XModule } from "./providers/x/x.module";

@Module({
  imports: [PrismaModule, InstagramModule, MessengerModule, GmailModule, TelegramModule, XModule],
  controllers: [IntegrationsController],
  providers: [IntegrationsService, MessageMapperService],
  exports: [IntegrationsService, MessageMapperService],
})
export class IntegrationsModule {}
