import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FlashSaleListComponent } from "./flash-sale-list/flash-sale-list.component";

const routes: Routes = [
        { path: "", component: FlashSaleListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class FlashSalesRoutingModule {}
