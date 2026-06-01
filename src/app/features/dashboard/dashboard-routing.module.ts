import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DashboardPageComponent } from "./dashboard-page/dashboard-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: DashboardPageComponent },
        {
            path: "overview",
            loadChildren: () => import("./overview/overview-routing.module").then(m => m.OverviewRoutingModule)
        },
        {
            path: "widgets",
            loadChildren: () => import("./widgets/widgets-routing.module").then(m => m.WidgetsRoutingModule)
        },
        {
            path: "charts",
            loadChildren: () => import("./charts/charts-routing.module").then(m => m.ChartsRoutingModule)
        },
        {
            path: "activity",
            loadChildren: () => import("./activity/activity-routing.module").then(m => m.ActivityRoutingModule)
        },
        {
            path: "alerts",
            loadChildren: () => import("./alerts/alerts-routing.module").then(m => m.AlertsRoutingModule)
        },
        {
            path: "quick-actions",
            loadChildren: () => import("./quick-actions/quick-actions-routing.module").then(m => m.QuickActionsRoutingModule)
        },
        {
            path: "recent",
            loadChildren: () => import("./recent/recent-routing.module").then(m => m.RecentRoutingModule)
        },
        {
            path: "favorites",
            loadChildren: () => import("./favorites/favorites-routing.module").then(m => m.FavoritesRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DashboardRoutingModule {}
