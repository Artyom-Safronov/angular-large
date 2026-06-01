import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FilterPanelComponent } from "./filter-panel/filter-panel.component";

const routes: Routes = [
        { path: "", component: FilterPanelComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SearchFiltersRoutingModule {}
