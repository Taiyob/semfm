// src/index.ts
import { IgnitorApp } from "./core/IgnitorApp";
import { AppLogger } from "./core/logging/logger";
import { config } from "./core/config";

// Providers (Infrastructure)
import { PrismaProvider } from "./providers/PrismaProvider";
import { prisma } from "./lib/prisma";

// Modules (Business Logic)
import { AuthModule } from "./modules/Auth/AuthModule";
import { UserModule } from "./modules/User/UserModule";
import { PropertyModule } from "./modules/Property/PropertyModule";
import { LeadModule } from "./modules/Lead/LeadModule";
import { InvestmentModule } from "./modules/Investment/InvestmentModule";
import { CalculationModule } from "./modules/Calculation/CalculationModule";
import { PlanModule } from "./modules/Plan/PlanModule";
import { SubscriptionModule } from "./modules/Subscription/SubscriptionModule";
import { AlertModule } from "./modules/Alert/AlertModule";
import { DashboardModule } from "./modules/Dashboard/DashboardModule";
import { ClubModule } from "./modules/Club/ClubModule";
import { CountryModule } from "./modules/Country/CountryModule";
import { MarketInsightModule } from "./modules/MarketInsight/MarketInsightModule";
import { BlogModule } from "./modules/Blog/BlogModule";
import { SystemSettingModule } from "./modules/SystemSetting/SystemSettingModule";
import { RegionModule } from "./modules/Region/RegionModule";
import { UploadModule } from "./modules/Upload/UploadModule";
import { NewsletterModule } from "./modules/Newsletter/NewsletterModule";

// Initialize the Ignitor Engine
const ignitor = new IgnitorApp();
const expressApp = ignitor.getApp();

let isInitialized = false;
let initializationPromise: Promise<void> | null = null;

async function bootstrap() {
  try {
    AppLogger.info("🗹 Starting application bootstrap");

    // 1. Register Infrastructure Providers
    AppLogger.info("⚙ Registering infrastructure...");
    ignitor.getContext().registerProvider("prisma", new PrismaProvider(prisma));

    // 2. Register Application Modules
    AppLogger.info("⚙ Registering modules...");
    ignitor.registerModule(new AuthModule());
    ignitor.registerModule(new UserModule());
    ignitor.registerModule(new AlertModule());
    ignitor.registerModule(new PropertyModule());
    ignitor.registerModule(new LeadModule());
    ignitor.registerModule(new InvestmentModule());
    ignitor.registerModule(new CalculationModule());
    ignitor.registerModule(new PlanModule());
    ignitor.registerModule(new SubscriptionModule());
    ignitor.registerModule(new DashboardModule());
    ignitor.registerModule(new ClubModule());
    ignitor.registerModule(new CountryModule());
    ignitor.registerModule(new MarketInsightModule());
    ignitor.registerModule(new BlogModule());
    ignitor.registerModule(new SystemSettingModule());
    ignitor.registerModule(new RegionModule());
    ignitor.registerModule(new UploadModule());
    ignitor.registerModule(new NewsletterModule());
    // ignitor.registerModule(new ProductModule());
    AppLogger.info("✔ All modules registered successfully");

    // Initialize Cron Jobs
    const { PropertySyncService } = await import('./modules/Property/PropertySyncService');
    const propertySyncService = new PropertySyncService();
    propertySyncService.initializeCron();
    AppLogger.info("✔ Cron jobs initialized");

    // 3. Spark the server!
    await ignitor.spark(config.server.port);

    AppLogger.info("✷ Ignitor sparked successfully");
    isInitialized = true;
  } catch (error) {
    AppLogger.error("⬤ Failed to initialize application:", {
      error: error instanceof Error ? error : new Error(String(error)),
      context: "application-bootstrap",
      stack: error instanceof Error ? error.stack : undefined,
    });
    throw error;
  }
}

// Handler for Vercel
export default async (req: any, res: any) => {
  if (!isInitialized) {
    if (!initializationPromise) {
      initializationPromise = bootstrap();
    }
    await initializationPromise;
  }
  return expressApp(req, res);
};

// Automatic start for local development
if (process.env.VERCEL !== "1") {
  bootstrap().catch((err) => {
    AppLogger.error("❌ Unhandled bootstrap error:", { error: err });
    process.exit(1);
  });
}
