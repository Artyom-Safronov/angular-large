import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { VendorTableComponent } from "./vendor-table/vendor-table.component";

const routes: Routes = [
        { path: "", component: VendorTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class VendorListRoutingModule {}
