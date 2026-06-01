import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StatsSummaryComponent } from "./stats-summary/stats-summary.component";

const routes: Routes = [
        { path: "", component: StatsSummaryComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OverviewRoutingModule {}
