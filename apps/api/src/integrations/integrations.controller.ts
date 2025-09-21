import { Body, Controller, Get, Param, Post, Query, Req, Res } from "@nestjs/common";
import type { Response, Request } from "express";
import { IntegrationsService } from "./integrations.service";

@Controller("integrations")
export class IntegrationsController {
  constructor(private readonly svc: IntegrationsService) {}

  // Démarre un flow d'intégration (ex: retourne l'URL OAuth)
  @Post(":provider/connect")
  async connect(@Param("provider") provider: string, @Body() body: any) {
    return this.svc.connect(provider.toUpperCase(), body);
  }

  // Callback OAuth standard (Gmail/X/Meta)
  @Get(":provider/callback")
  async callback(@Param("provider") provider: string, @Query() query: any, @Res() res: Response) {
    const url = await this.svc.callback(provider.toUpperCase(), query);
    // Redirige vers le front (ex: /profile?connected=ok)
    return res.redirect(url ?? "http://localhost:3000/profile?connected=ok");
  }

  // Webhook receiver (Meta, Telegram, etc.)
  @Post(":provider/webhook")
  async webhook(@Param("provider") provider: string, @Req() req: Request) {
    return this.svc.webhook(provider.toUpperCase(), req);
  }

  // Polling manuel (fallback si pas de webhook)
  @Post(":provider/poll")
  async poll(@Param("provider") provider: string) {
    return this.svc.poll(provider.toUpperCase());
  }
}
