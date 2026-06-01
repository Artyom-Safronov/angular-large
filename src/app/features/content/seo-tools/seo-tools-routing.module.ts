import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SeoOverviewPanelComponent } from "./seo-overview-panel/seo-overview-panel.component";

const routes: Routes = [
        { path: "", component: SeoOverviewPanelComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SeoToolsRoutingModule {}
