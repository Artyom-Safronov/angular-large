import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PricingPageComponent } from "./pricing-page/pricing-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: PricingPageComponent },
        {
            path: "price-lists",
            loadChildren: () => import("./price-lists/price-lists-routing.module").then(m => m.PriceListsRoutingModule)
        },
        {
            path: "price-rules",
            loadChildren: () => import("./price-rules/price-rules-routing.module").then(m => m.PriceRulesRoutingModule)
        },
        {
            path: "tier-pricing",
            loadChildren: () => import("./tier-pricing/tier-pricing-routing.module").then(m => m.TierPricingRoutingModule)
        },
        {
            path: "bulk-pricing",
            loadChildren: () => import("./bulk-pricing/bulk-pricing-routing.module").then(m => m.BulkPricingRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PricingRoutingModule {}
