import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { VendorProductListComponent } from "./vendor-product-list/vendor-product-list.component";

const routes: Routes = [
        { path: "", component: VendorProductListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class VendorProductsRoutingModule {}
