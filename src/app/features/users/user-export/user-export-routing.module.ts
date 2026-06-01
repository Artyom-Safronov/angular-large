import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ExportOptionsPanelComponent } from "./export-options-panel/export-options-panel.component";

const routes: Routes = [
        { path: "", component: ExportOptionsPanelComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserExportRoutingModule {}
