import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CategoryBasicFormComponent } from "./category-basic-form/category-basic-form.component";

const routes: Routes = [
        { path: "", component: CategoryBasicFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CategoryFormRoutingModule {}
