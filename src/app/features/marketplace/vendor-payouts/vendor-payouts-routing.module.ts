import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PayoutListComponent } from "./payout-list/payout-list.component";

const routes: Routes = [
        { path: "", component: PayoutListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class VendorPayoutsRoutingModule {}
