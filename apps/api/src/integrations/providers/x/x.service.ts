import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../prisma/prisma.service";

@Injectable()
export class XService {
  constructor(private prisma: PrismaService) {}
  // buildAuthUrl, exchangeCode, subscribeWebhook, upsertChannel, mapMessage...
  buildAuthUrl() {
    return "https://x.com/oauth/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=code&scope=read,write";
  }
}
