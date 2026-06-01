import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MatrixTableComponent } from "./matrix-table/matrix-table.component";

const routes: Routes = [
        { path: "", component: MatrixTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PermissionMatrixRoutingModule {}
