import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "./core/guards/auth.guard";

const routes: Routes = [
    {
        path: "auth",
        loadChildren: () => import("./features/auth/auth.module").then(m => m.AuthModule)
    },
    {
        path: "",
        canActivate: [AuthGuard],
        children: [
            { path: "", redirectTo: "dashboard", pathMatch: "full" },
        {
            path: "auth",
            loadChildren: () => import("./features/auth/auth.module").then(m => m.AuthModule)
        },
        {
            path: "dashboard",
            loadChildren: () => import("./features/dashboard/dashboard.module").then(m => m.DashboardModule)
        },
        {
            path: "users",
            loadChildren: () => import("./features/users/users.module").then(m => m.UsersModule)
        },
        {
            path: "roles",
            loadChildren: () => import("./features/roles/roles.module").then(m => m.RolesModule)
        },
        {
            path: "products",
            loadChildren: () => import("./features/products/products.module").then(m => m.ProductsModule)
        },
        {
            path: "categories",
            loadChildren: () => import("./features/categories/categories.module").then(m => m.CategoriesModule)
        },
        {
            path: "orders",
            loadChildren: () => import("./features/orders/orders.module").then(m => m.OrdersModule)
        },
        {
            path: "customers",
            loadChildren: () => import("./features/customers/customers.module").then(m => m.CustomersModule)
        },
        {
            path: "inventory",
            loadChildren: () => import("./features/inventory/inventory.module").then(m => m.InventoryModule)
        },
        {
            path: "suppliers",
            loadChildren: () => import("./features/suppliers/suppliers.module").then(m => m.SuppliersModule)
        },
        {
            path: "finance",
            loadChildren: () => import("./features/finance/finance.module").then(m => m.FinanceModule)
        },
        {
            path: "shipping",
            loadChildren: () => import("./features/shipping/shipping.module").then(m => m.ShippingModule)
        },
        {
            path: "promotions",
            loadChildren: () => import("./features/promotions/promotions.module").then(m => m.PromotionsModule)
        },
        {
            path: "content",
            loadChildren: () => import("./features/content/content.module").then(m => m.ContentModule)
        },
        {
            path: "media",
            loadChildren: () => import("./features/media/media.module").then(m => m.MediaModule)
        },
        {
            path: "analytics",
            loadChildren: () => import("./features/analytics/analytics.module").then(m => m.AnalyticsModule)
        },
        {
            path: "reports",
            loadChildren: () => import("./features/reports/reports.module").then(m => m.ReportsModule)
        },
        {
            path: "notifications",
            loadChildren: () => import("./features/notifications/notifications.module").then(m => m.NotificationsModule)
        },
        {
            path: "support",
            loadChildren: () => import("./features/support/support.module").then(m => m.SupportModule)
        },
        {
            path: "settings",
            loadChildren: () => import("./features/settings/settings.module").then(m => m.SettingsModule)
        },
        {
            path: "marketplace",
            loadChildren: () => import("./features/marketplace/marketplace.module").then(m => m.MarketplaceModule)
        },
        {
            path: "search",
            loadChildren: () => import("./features/search/search.module").then(m => m.SearchModule)
        },
        {
            path: "audit",
            loadChildren: () => import("./features/audit/audit.module").then(m => m.AuditModule)
        },
        {
            path: "workflow",
            loadChildren: () => import("./features/workflow/workflow.module").then(m => m.WorkflowModule)
        },
        {
            path: "integrations",
            loadChildren: () => import("./features/integrations/integrations.module").then(m => m.IntegrationsModule)
        },
        {
            path: "onboarding",
            loadChildren: () => import("./features/onboarding/onboarding.module").then(m => m.OnboardingModule)
        },
        {
            path: "profile",
            loadChildren: () => import("./features/profile/profile.module").then(m => m.ProfileModule)
        },
        {
            path: "pricing",
            loadChildren: () => import("./features/pricing/pricing.module").then(m => m.PricingModule)
        }
        ]
    },
    { path: "**", redirectTo: "dashboard" }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: "enabled" })],
    exports: [RouterModule]
})
export class AppRoutingModule {}
