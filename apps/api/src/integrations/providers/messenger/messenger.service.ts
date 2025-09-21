import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../prisma/prisma.service";

@Injectable()
export class MessengerService {
  constructor(private prisma: PrismaService) {}
  // buildAuthUrl, exchangeCode, subscribeWebhook, upsertChannel, mapMessage...
}
