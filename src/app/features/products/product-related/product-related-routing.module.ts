import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RelatedProductsListComponent } from "./related-products-list/related-products-list.component";

const routes: Routes = [
        { path: "", component: RelatedProductsListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProductRelatedRoutingModule {}
