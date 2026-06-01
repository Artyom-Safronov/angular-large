import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RolesPageComponent } from "./roles-page/roles-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: RolesPageComponent },
        {
            path: "role-list",
            loadChildren: () => import("./role-list/role-list-routing.module").then(m => m.RoleListRoutingModule)
        },
        {
            path: "role-detail",
            loadChildren: () => import("./role-detail/role-detail-routing.module").then(m => m.RoleDetailRoutingModule)
        },
        {
            path: "role-form",
            loadChildren: () => import("./role-form/role-form-routing.module").then(m => m.RoleFormRoutingModule)
        },
        {
            path: "permission-matrix",
            loadChildren: () => import("./permission-matrix/permission-matrix-routing.module").then(m => m.PermissionMatrixRoutingModule)
        },
        {
            path: "permission-groups",
            loadChildren: () => import("./permission-groups/permission-groups-routing.module").then(m => m.PermissionGroupsRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RolesRoutingModule {}
