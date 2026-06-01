import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AnalyticsPageComponent } from "./analytics-page/analytics-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: AnalyticsPageComponent },
        {
            path: "sales-analytics",
            loadChildren: () => import("./sales-analytics/sales-analytics-routing.module").then(m => m.SalesAnalyticsRoutingModule)
        },
        {
            path: "customer-analytics",
            loadChildren: () => import("./customer-analytics/customer-analytics-routing.module").then(m => m.CustomerAnalyticsRoutingModule)
        },
        {
            path: "product-analytics",
            loadChildren: () => import("./product-analytics/product-analytics-routing.module").then(m => m.ProductAnalyticsRoutingModule)
        },
        {
            path: "traffic-analytics",
            loadChildren: () => import("./traffic-analytics/traffic-analytics-routing.module").then(m => m.TrafficAnalyticsRoutingModule)
        },
        {
            path: "conversion-analytics",
            loadChildren: () => import("./conversion-analytics/conversion-analytics-routing.module").then(m => m.ConversionAnalyticsRoutingModule)
        },
        {
            path: "revenue-analytics",
            loadChildren: () => import("./revenue-analytics/revenue-analytics-routing.module").then(m => m.RevenueAnalyticsRoutingModule)
        },
        {
            path: "analytics-dashboard",
            loadChildren: () => import("./analytics-dashboard/analytics-dashboard-routing.module").then(m => m.AnalyticsDashboardRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AnalyticsRoutingModule {}
