import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AdvancedSearchFormComponent } from "./advanced-search-form/advanced-search-form.component";

const routes: Routes = [
        { path: "", component: AdvancedSearchFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AdvancedSearchRoutingModule {}
