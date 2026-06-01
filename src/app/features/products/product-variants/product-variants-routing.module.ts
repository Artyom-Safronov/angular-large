import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { VariantTableComponent } from "./variant-table/variant-table.component";

const routes: Routes = [
        { path: "", component: VariantTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductVariantsRoutingModule {}
