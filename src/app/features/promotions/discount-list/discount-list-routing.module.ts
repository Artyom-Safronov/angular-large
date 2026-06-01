import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DiscountTableComponent } from "./discount-table/discount-table.component";

const routes: Routes = [
        { path: "", component: DiscountTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DiscountListRoutingModule {}
