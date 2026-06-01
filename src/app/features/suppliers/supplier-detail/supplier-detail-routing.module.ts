import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SupplierInfoCardComponent } from "./supplier-info-card/supplier-info-card.component";

const routes: Routes = [
        { path: "", component: SupplierInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SupplierDetailRoutingModule {}
