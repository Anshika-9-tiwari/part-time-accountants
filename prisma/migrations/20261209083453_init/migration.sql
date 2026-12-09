-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED', 'SPAM');

-- CreateEnum
CREATE TYPE "Country" AS ENUM ('US', 'UK', 'AU', 'CA', 'OTHER');

-- CreateEnum
CREATE TYPE "ClientType" AS ENUM ('BUSINESS', 'ACCOUNTING_FIRM');

-- CreateEnum
CREATE TYPE "ContactTopic" AS ENUM ('SALES', 'SUPPORT', 'PARTNERSHIP', 'OTHER');

-- CreateEnum
CREATE TYPE "Engagement" AS ENUM ('PAYG', 'STARTER', 'GROWTH', 'DEDICATED', 'TEAM', 'UNSURE');

-- CreateTable
CREATE TABLE "ContactMessage" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "sourcePage" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "company" TEXT,
    "country" "Country" NOT NULL,
    "topic" "ContactTopic" NOT NULL,
    "message" TEXT NOT NULL,
    "consent" BOOLEAN NOT NULL,

    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HireRequest" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "sourcePage" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "website" TEXT,
    "country" "Country" NOT NULL,
    "clientType" "ClientType" NOT NULL,
    "industry" TEXT NOT NULL,
    "companySize" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "experienceLevel" TEXT NOT NULL,
    "services" TEXT[],
    "software" TEXT[],
    "engagement" "Engagement" NOT NULL,
    "hoursPerWeek" INTEGER,
    "timeZone" TEXT NOT NULL,
    "startWhen" TEXT NOT NULL,
    "budget" TEXT,
    "notes" TEXT,
    "contactMethod" TEXT NOT NULL,
    "consent" BOOLEAN NOT NULL,

    CONSTRAINT "HireRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FreeTrialRequest" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "sourcePage" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "workEmail" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "website" TEXT,
    "country" "Country" NOT NULL,
    "clientType" "ClientType" NOT NULL,
    "industry" TEXT NOT NULL,
    "accountingSoftware" TEXT NOT NULL,
    "servicesToTry" TEXT[],
    "monthlyTransactions" TEXT NOT NULL,
    "preferredStart" DATE,
    "timeZone" TEXT NOT NULL,
    "notes" TEXT,
    "agreedToTerms" BOOLEAN NOT NULL,

    CONSTRAINT "FreeTrialRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsletterSubscriber" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "sourcePage" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "NewsletterSubscriber_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ContactMessage_email_createdAt_idx" ON "ContactMessage"("email", "createdAt");

-- CreateIndex
CREATE INDEX "HireRequest_email_createdAt_idx" ON "HireRequest"("email", "createdAt");

-- CreateIndex
CREATE INDEX "FreeTrialRequest_workEmail_createdAt_idx" ON "FreeTrialRequest"("workEmail", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "NewsletterSubscriber_email_key" ON "NewsletterSubscriber"("email");
