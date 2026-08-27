-- CreateExtension for pgvector
CREATE EXTENSION IF NOT EXISTS "vector";

-- CreateTable for users
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL UNIQUE,
    "username" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- CreateTable for memories
CREATE TABLE "Memory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "source" TEXT,
    "content" TEXT NOT NULL,
    "summary" TEXT,
    "metadata" JSONB,
    "embedding" vector(1536),
    "entities" TEXT[],
    "topics" TEXT[],
    "capturedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Memory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE
);

-- CreateTable for projects
CREATE TABLE "Project" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Project_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE
);

-- CreateTable for project memories
CREATE TABLE "ProjectMemory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "projectId" TEXT NOT NULL,
    "memoryId" TEXT NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProjectMemory_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE,
    CONSTRAINT "ProjectMemory_memoryId_fkey" FOREIGN KEY ("memoryId") REFERENCES "Memory" ("id") ON DELETE CASCADE
);

-- CreateTable for memory notes
CREATE TABLE "MemoryNote" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "memoryId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "MemoryNote_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE,
    CONSTRAINT "MemoryNote_memoryId_fkey" FOREIGN KEY ("memoryId") REFERENCES "Memory" ("id") ON DELETE CASCADE
);

-- CreateTable for footprint scans
CREATE TABLE "FootprintScan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "searchIdentifiers" TEXT[],
    "status" TEXT NOT NULL DEFAULT 'pending',
    "totalFindings" INTEGER NOT NULL DEFAULT 0,
    "riskScore" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),
    CONSTRAINT "FootprintScan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE
);

-- CreateTable for footprint findings
CREATE TABLE "FootprintFinding" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "scanId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "url" TEXT,
    "source" TEXT NOT NULL,
    "matchConfidence" TEXT,
    "riskLevel" TEXT NOT NULL DEFAULT 'low',
    "metadata" JSONB,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "FootprintFinding_scanId_fkey" FOREIGN KEY ("scanId") REFERENCES "FootprintScan" ("id") ON DELETE CASCADE
);

-- CreateIndex
CREATE INDEX "Memory_userId_createdAt_idx" ON "Memory"("userId", "createdAt");
CREATE INDEX "Memory_userId_capturedAt_idx" ON "Memory"("userId", "capturedAt");
CREATE INDEX "Project_userId_idx" ON "Project"("userId");
CREATE INDEX "ProjectMemory_projectId_idx" ON "ProjectMemory"("projectId");
CREATE INDEX "ProjectMemory_memoryId_idx" ON "ProjectMemory"("memoryId");
CREATE INDEX "MemoryNote_userId_memoryId_idx" ON "MemoryNote"("userId", "memoryId");
CREATE INDEX "FootprintScan_userId_createdAt_idx" ON "FootprintScan"("userId", "createdAt");
CREATE INDEX "FootprintFinding_scanId_idx" ON "FootprintFinding"("scanId");
CREATE INDEX "FootprintFinding_category_idx" ON "FootprintFinding"("category");
CREATE INDEX "FootprintFinding_status_idx" ON "FootprintFinding"("status");

-- CreateUnique constraints
CREATE UNIQUE INDEX "ProjectMemory_projectId_memoryId_key" ON "ProjectMemory"("projectId", "memoryId");
