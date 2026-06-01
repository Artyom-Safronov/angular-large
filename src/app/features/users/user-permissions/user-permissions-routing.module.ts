import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PermissionTreeComponent } from "./permission-tree/permission-tree.component";

const routes: Routes = [
        { path: "", component: PermissionTreeComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserPermissionsRoutingModule {}
