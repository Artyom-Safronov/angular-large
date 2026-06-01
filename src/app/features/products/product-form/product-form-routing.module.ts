import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductBasicFormComponent } from "./product-basic-form/product-basic-form.component";

const routes: Routes = [
        { path: "", component: ProductBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductFormRoutingModule {}
