import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AnalyticsOverviewComponent } from "./analytics-overview/analytics-overview.component";

const routes: Routes = [
        { path: "", component: AnalyticsOverviewComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AnalyticsDashboardRoutingModule {}
