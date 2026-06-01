import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RevenueSummaryCardComponent } from "./revenue-summary-card/revenue-summary-card.component";

const routes: Routes = [
        { path: "", component: RevenueSummaryCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FinanceReportsRoutingModule {}
