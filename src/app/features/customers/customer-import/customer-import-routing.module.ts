import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ImportFormComponent } from "./import-form/import-form.component";

const routes: Routes = [
        { path: "", component: ImportFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerImportRoutingModule {}
