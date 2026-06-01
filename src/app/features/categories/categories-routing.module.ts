import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CategoriesPageComponent } from "./categories-page/categories-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: CategoriesPageComponent },
        {
            path: "category-list",
            loadChildren: () => import("./category-list/category-list-routing.module").then(m => m.CategoryListRoutingModule)
        },
        {
            path: "category-detail",
            loadChildren: () => import("./category-detail/category-detail-routing.module").then(m => m.CategoryDetailRoutingModule)
        },
        {
            path: "category-form",
            loadChildren: () => import("./category-form/category-form-routing.module").then(m => m.CategoryFormRoutingModule)
        },
        {
            path: "category-tree",
            loadChildren: () => import("./category-tree/category-tree-routing.module").then(m => m.CategoryTreeRoutingModule)
        },
        {
            path: "category-attributes",
            loadChildren: () => import("./category-attributes/category-attributes-routing.module").then(m => m.CategoryAttributesRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CategoriesRoutingModule {}
