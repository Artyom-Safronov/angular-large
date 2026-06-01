import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CustomersPageComponent } from "./customers-page/customers-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: CustomersPageComponent },
        {
            path: "customer-list",
            loadChildren: () => import("./customer-list/customer-list-routing.module").then(m => m.CustomerListRoutingModule)
        },
        {
            path: "customer-detail",
            loadChildren: () => import("./customer-detail/customer-detail-routing.module").then(m => m.CustomerDetailRoutingModule)
        },
        {
            path: "customer-form",
            loadChildren: () => import("./customer-form/customer-form-routing.module").then(m => m.CustomerFormRoutingModule)
        },
        {
            path: "customer-orders",
            loadChildren: () => import("./customer-orders/customer-orders-routing.module").then(m => m.CustomerOrdersRoutingModule)
        },
        {
            path: "customer-address",
            loadChildren: () => import("./customer-address/customer-address-routing.module").then(m => m.CustomerAddressRoutingModule)
        },
        {
            path: "customer-groups",
            loadChildren: () => import("./customer-groups/customer-groups-routing.module").then(m => m.CustomerGroupsRoutingModule)
        },
        {
            path: "customer-segments",
            loadChildren: () => import("./customer-segments/customer-segments-routing.module").then(m => m.CustomerSegmentsRoutingModule)
        },
        {
            path: "customer-loyalty",
            loadChildren: () => import("./customer-loyalty/customer-loyalty-routing.module").then(m => m.CustomerLoyaltyRoutingModule)
        },
        {
            path: "customer-import",
            loadChildren: () => import("./customer-import/customer-import-routing.module").then(m => m.CustomerImportRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomersRoutingModule {}
