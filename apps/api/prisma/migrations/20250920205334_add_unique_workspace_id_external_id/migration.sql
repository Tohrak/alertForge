/*
  Warnings:

  - A unique constraint covering the columns `[workspaceId,externalId]` on the table `Contact` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[workspaceId,externalId]` on the table `Thread` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Contact_workspaceId_externalId_key" ON "public"."Contact"("workspaceId", "externalId");

-- CreateIndex
CREATE UNIQUE INDEX "Thread_workspaceId_externalId_key" ON "public"."Thread"("workspaceId", "externalId");
