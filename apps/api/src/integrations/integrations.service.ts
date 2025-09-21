import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
// Define IntegrationProvider enum locally if not exported by @prisma/client
export enum IntegrationProvider {
  GMAIL = "GMAIL",
  INSTAGRAM = "INSTAGRAM",
  MESSENGER = "MESSENGER",
  TELEGRAM = "TELEGRAM",
  X = "X",
  // Add other providers as needed
}

@Injectable()
export class IntegrationsService {
  constructor(private prisma: PrismaService) {}

  async connect(providerStr: string, body: any) {
    const provider = providerStr as keyof typeof IntegrationProvider;
    if (!IntegrationProvider[provider]) throw new NotFoundException("Unknown provider");

    // Ici: déléguer au service du provider (ex: construire URL OAuth)
    // Pour l’instant, renversons un placeholder :
    return { provider, next: `/integrations/${provider.toLowerCase()}/callback` };
  }

  async callback(providerStr: string, query: any) {
    // Échanger code->tokens, créer Integration + OAuthToken, créer Channel(s)
    // Retourne une URL de redirection front
    return "http://localhost:3000/profile?connected=" + providerStr.toLowerCase();
  }

  async webhook(providerStr: string, req: any) {
    // Stocke brut dans WebhookEvent pour traçabilité
    const provider = providerStr as keyof typeof IntegrationProvider;
    // Trouver integration par secret/headers si besoin
    // this.prisma.webhookEvent.create({ data: { ... }})
    return { ok: true };
  }

  async poll(providerStr: string) {
    // Appelle l’API distante pour récupérer nouveaux messages (fallback)
    return { ok: true, provider: providerStr };
  }
}
