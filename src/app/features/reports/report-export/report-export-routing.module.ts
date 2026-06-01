import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ExportOptionsFormComponent } from "./export-options-form/export-options-form.component";

const routes: Routes = [
        { path: "", component: ExportOptionsFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ReportExportRoutingModule {}
