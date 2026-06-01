import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CategoryInfoCardComponent } from "./category-info-card/category-info-card.component";

const routes: Routes = [
        { path: "", component: CategoryInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CategoryDetailRoutingModule {}
