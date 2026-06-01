import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ConversionFunnelChartComponent } from "./conversion-funnel-chart/conversion-funnel-chart.component";

const routes: Routes = [
        { path: "", component: ConversionFunnelChartComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ConversionAnalyticsRoutingModule {}
