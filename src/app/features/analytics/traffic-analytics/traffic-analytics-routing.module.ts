import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TrafficChartComponent } from "./traffic-chart/traffic-chart.component";

const routes: Routes = [
        { path: "", component: TrafficChartComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TrafficAnalyticsRoutingModule {}
