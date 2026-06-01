import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MarketplacePageComponent } from "./marketplace-page/marketplace-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: MarketplacePageComponent },
        {
            path: "vendor-list",
            loadChildren: () => import("./vendor-list/vendor-list-routing.module").then(m => m.VendorListRoutingModule)
        },
        {
            path: "vendor-detail",
            loadChildren: () => import("./vendor-detail/vendor-detail-routing.module").then(m => m.VendorDetailRoutingModule)
        },
        {
            path: "vendor-form",
            loadChildren: () => import("./vendor-form/vendor-form-routing.module").then(m => m.VendorFormRoutingModule)
        },
        {
            path: "vendor-products",
            loadChildren: () => import("./vendor-products/vendor-products-routing.module").then(m => m.VendorProductsRoutingModule)
        },
        {
            path: "vendor-payouts",
            loadChildren: () => import("./vendor-payouts/vendor-payouts-routing.module").then(m => m.VendorPayoutsRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MarketplaceRoutingModule {}
