-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "industry" TEXT,
    "organizationSize" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "projectId" TEXT,
    "recommendedServiceModel" TEXT NOT NULL,
    "recommendedDeploymentModel" TEXT NOT NULL,
    "confidenceScore" INTEGER NOT NULL,
    "explanation" TEXT NOT NULL,
    "inputData" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CostComparison" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "projectId" TEXT,
    "serviceModel" TEXT NOT NULL,
    "computeCost" DECIMAL(12,2) NOT NULL,
    "storageCost" DECIMAL(12,2) NOT NULL,
    "networkCost" DECIMAL(12,2) NOT NULL,
    "additionalCost" DECIMAL(12,2) NOT NULL,
    "totalMonthlyCost" DECIMAL(12,2) NOT NULL,
    "calculationDetails" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CostComparison_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScalingSimulation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "projectId" TEXT,
    "simulationName" TEXT NOT NULL,
    "initialInstances" INTEGER NOT NULL,
    "minimumInstances" INTEGER NOT NULL,
    "maximumInstances" INTEGER NOT NULL,
    "scaleUpThreshold" INTEGER NOT NULL,
    "scaleDownThreshold" INTEGER NOT NULL,
    "peakCpu" INTEGER NOT NULL,
    "maximumActiveInstances" INTEGER NOT NULL,
    "totalScalingEvents" INTEGER NOT NULL,
    "estimatedCost" DECIMAL(12,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ScalingSimulation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScalingEvent" (
    "id" TEXT NOT NULL,
    "simulationId" TEXT NOT NULL,
    "timestamp" INTEGER NOT NULL,
    "cpuUtilization" INTEGER NOT NULL,
    "activeInstances" INTEGER NOT NULL,
    "eventType" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "ScalingEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Project_userId_idx" ON "Project"("userId");

-- CreateIndex
CREATE INDEX "Recommendation_userId_idx" ON "Recommendation"("userId");

-- CreateIndex
CREATE INDEX "CostComparison_userId_idx" ON "CostComparison"("userId");

-- CreateIndex
CREATE INDEX "ScalingSimulation_userId_idx" ON "ScalingSimulation"("userId");

-- CreateIndex
CREATE INDEX "ScalingEvent_simulationId_idx" ON "ScalingEvent"("simulationId");

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CostComparison" ADD CONSTRAINT "CostComparison_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CostComparison" ADD CONSTRAINT "CostComparison_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScalingSimulation" ADD CONSTRAINT "ScalingSimulation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScalingSimulation" ADD CONSTRAINT "ScalingSimulation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScalingEvent" ADD CONSTRAINT "ScalingEvent_simulationId_fkey" FOREIGN KEY ("simulationId") REFERENCES "ScalingSimulation"("id") ON DELETE CASCADE ON UPDATE CASCADE;
