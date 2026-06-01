import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { OrderCustomerSelectComponent } from "./order-customer-select/order-customer-select.component";

const routes: Routes = [
        { path: "", component: OrderCustomerSelectComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OrderCreateRoutingModule {}
