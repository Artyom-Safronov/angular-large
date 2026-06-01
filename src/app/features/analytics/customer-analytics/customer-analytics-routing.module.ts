import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CustomerGrowthChartComponent } from "./customer-growth-chart/customer-growth-chart.component";

const routes: Routes = [
        { path: "", component: CustomerGrowthChartComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerAnalyticsRoutingModule {}
