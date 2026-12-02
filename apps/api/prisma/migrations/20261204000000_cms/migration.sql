CREATE TABLE "CmsPage" (
  "key" TEXT NOT NULL, "draftTitle" TEXT NOT NULL, "draftBody" TEXT NOT NULL,
  "publishedTitle" TEXT, "publishedBody" TEXT, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "CmsPage_pkey" PRIMARY KEY ("key")
);
CREATE TABLE "CmsRevision" (
  "id" TEXT NOT NULL, "pageKey" TEXT NOT NULL, "actorId" TEXT NOT NULL,
  "action" TEXT NOT NULL, "title" TEXT NOT NULL, "body" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "CmsRevision_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "CmsRevision_pageKey_createdAt_idx" ON "CmsRevision"("pageKey", "createdAt");
