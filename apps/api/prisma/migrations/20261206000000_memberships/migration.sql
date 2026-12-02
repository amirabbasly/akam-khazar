CREATE TABLE "UnitMembership" (
 "id" TEXT PRIMARY KEY, "userId" TEXT NOT NULL, "unit" TEXT NOT NULL, "position" TEXT NOT NULL,
 "title" TEXT NOT NULL DEFAULT '', "supervisorId" TEXT,
 "canView" BOOLEAN NOT NULL DEFAULT false, "canCreate" BOOLEAN NOT NULL DEFAULT false,
 "canEdit" BOOLEAN NOT NULL DEFAULT false, "canRefer" BOOLEAN NOT NULL DEFAULT false,
 "canApprove" BOOLEAN NOT NULL DEFAULT false, "canArchive" BOOLEAN NOT NULL DEFAULT false,
 "active" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "UnitMembership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
 CONSTRAINT "UnitMembership_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "UnitMembership_userId_unit_key" ON "UnitMembership"("userId", "unit");
CREATE INDEX "UnitMembership_unit_active_idx" ON "UnitMembership"("unit", "active");
CREATE TABLE "MembershipEvent" (
 "id" TEXT PRIMARY KEY, "actorId" TEXT NOT NULL, "membershipId" TEXT NOT NULL, "userId" TEXT NOT NULL,
 "unit" TEXT NOT NULL, "action" TEXT NOT NULL, "before" JSONB, "after" JSONB NOT NULL,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "MembershipEvent_membershipId_createdAt_idx" ON "MembershipEvent"("membershipId", "createdAt");
