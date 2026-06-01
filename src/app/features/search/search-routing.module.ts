import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SearchPageComponent } from "./search-page/search-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: SearchPageComponent },
        {
            path: "search-results",
            loadChildren: () => import("./search-results/search-results-routing.module").then(m => m.SearchResultsRoutingModule)
        },
        {
            path: "search-filters",
            loadChildren: () => import("./search-filters/search-filters-routing.module").then(m => m.SearchFiltersRoutingModule)
        },
        {
            path: "advanced-search",
            loadChildren: () => import("./advanced-search/advanced-search-routing.module").then(m => m.AdvancedSearchRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SearchRoutingModule {}
