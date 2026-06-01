import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SuppliersPageComponent } from "./suppliers-page/suppliers-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: SuppliersPageComponent },
        {
            path: "supplier-list",
            loadChildren: () => import("./supplier-list/supplier-list-routing.module").then(m => m.SupplierListRoutingModule)
        },
        {
            path: "supplier-detail",
            loadChildren: () => import("./supplier-detail/supplier-detail-routing.module").then(m => m.SupplierDetailRoutingModule)
        },
        {
            path: "supplier-form",
            loadChildren: () => import("./supplier-form/supplier-form-routing.module").then(m => m.SupplierFormRoutingModule)
        },
        {
            path: "supplier-products",
            loadChildren: () => import("./supplier-products/supplier-products-routing.module").then(m => m.SupplierProductsRoutingModule)
        },
        {
            path: "supplier-orders",
            loadChildren: () => import("./supplier-orders/supplier-orders-routing.module").then(m => m.SupplierOrdersRoutingModule)
        },
        {
            path: "supplier-contacts",
            loadChildren: () => import("./supplier-contacts/supplier-contacts-routing.module").then(m => m.SupplierContactsRoutingModule)
        },
        {
            path: "purchase-orders",
            loadChildren: () => import("./purchase-orders/purchase-orders-routing.module").then(m => m.PurchaseOrdersRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SuppliersRoutingModule {}
