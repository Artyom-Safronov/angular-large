import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SupplierProductListComponent } from "./supplier-product-list/supplier-product-list.component";

const routes: Routes = [
        { path: "", component: SupplierProductListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SupplierProductsRoutingModule {}
