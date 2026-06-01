import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TierTableComponent } from "./tier-table/tier-table.component";

const routes: Routes = [
        { path: "", component: TierTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TierPricingRoutingModule {}
