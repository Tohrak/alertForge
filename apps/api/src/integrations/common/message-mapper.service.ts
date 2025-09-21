import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../prisma/prisma.service";

type NormalizedIncoming = {
  workspaceId: string;
  channelId: string;
  externalMessageId?: string;
  externalThreadId?: string;
  externalContactId?: string;
  contactName?: string;
  contactHandle?: string; // email / @username / phone
  direction: "in" | "out";
  text?: string;
  payload?: any;
  timestamp?: Date;
};

@Injectable()
export class MessageMapperService {
  constructor(private prisma: PrismaService) {}

  async upsertAll(n: NormalizedIncoming) {
    const createdAt = n.timestamp ?? new Date();

    const contact = await this.prisma.contact.upsert({
      where: { workspaceId_externalId: { workspaceId: n.workspaceId, externalId: n.externalContactId ?? "" } },
      update: { name: n.contactName ?? undefined, handle: n.contactHandle ?? undefined },
      create: {
        workspaceId: n.workspaceId,
        externalId: n.externalContactId ?? undefined,
        name: n.contactName ?? undefined,
        handle: n.contactHandle ?? undefined,
      },
    });

    const thread = await this.prisma.thread.upsert({
      where: { workspaceId_externalId: { workspaceId: n.workspaceId, externalId: n.externalThreadId ?? "" } },
      update: { lastMessageAt: createdAt, contactId: contact.id },
      create: {
        workspaceId: n.workspaceId,
        channelId: n.channelId,
        externalId: n.externalThreadId ?? undefined,
        contactId: contact.id,
        lastMessageAt: createdAt,
      },
    });

    const message = await this.prisma.message.create({
      data: {
        workspaceId: n.workspaceId,
        channelId: n.channelId,
        threadId: thread.id,
        contactId: contact.id,
        externalId: n.externalMessageId ?? undefined,
        direction: n.direction,
        text: n.text,
        payloadJson: n.payload ?? undefined,
        createdAt,
      },
    });

    return { contact, thread, message };
  }
}
