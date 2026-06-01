import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RevenueChartComponent } from "./revenue-chart/revenue-chart.component";

const routes: Routes = [
        { path: "", component: RevenueChartComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RevenueAnalyticsRoutingModule {}
