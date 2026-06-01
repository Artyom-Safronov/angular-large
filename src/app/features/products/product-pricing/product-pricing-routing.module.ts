import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PricingTiersTableComponent } from "./pricing-tiers-table/pricing-tiers-table.component";

const routes: Routes = [
        { path: "", component: PricingTiersTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductPricingRoutingModule {}
