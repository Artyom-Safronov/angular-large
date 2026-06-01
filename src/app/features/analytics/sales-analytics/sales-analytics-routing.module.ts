import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SalesChartComponent } from "./sales-chart/sales-chart.component";

const routes: Routes = [
        { path: "", component: SalesChartComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SalesAnalyticsRoutingModule {}
