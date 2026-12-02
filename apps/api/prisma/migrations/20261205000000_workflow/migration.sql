CREATE TABLE "WorkflowItem" (
  "id" TEXT PRIMARY KEY, "trackingCode" TEXT NOT NULL UNIQUE,
  "title" TEXT NOT NULL, "description" TEXT NOT NULL DEFAULT '',
  "originUnit" TEXT NOT NULL, "destinationUnit" TEXT NOT NULL,
  "creatorId" TEXT NOT NULL, "assigneeId" TEXT,
  "priority" TEXT NOT NULL DEFAULT 'NORMAL', "status" TEXT NOT NULL DEFAULT 'NEW',
  "startsAt" TIMESTAMP(3), "dueAt" TIMESTAMP(3), "progress" INTEGER NOT NULL DEFAULT 0,
  "result" TEXT NOT NULL DEFAULT '', "version" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "WorkflowItem_progress_check" CHECK ("progress" >= 0 AND "progress" <= 100)
);
CREATE INDEX "WorkflowItem_assigneeId_status_idx" ON "WorkflowItem"("assigneeId", "status");
CREATE INDEX "WorkflowItem_destinationUnit_status_idx" ON "WorkflowItem"("destinationUnit", "status");
CREATE TABLE "WorkflowEvent" (
  "id" TEXT PRIMARY KEY, "itemId" TEXT NOT NULL REFERENCES "WorkflowItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  "actorId" TEXT NOT NULL, "action" TEXT NOT NULL, "fromStatus" TEXT, "toStatus" TEXT,
  "note" TEXT NOT NULL DEFAULT '', "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "WorkflowEvent_itemId_createdAt_idx" ON "WorkflowEvent"("itemId", "createdAt");
