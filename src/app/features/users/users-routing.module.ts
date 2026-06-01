import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UsersPageComponent } from "./users-page/users-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: UsersPageComponent },
        {
            path: "user-list",
            loadChildren: () => import("./user-list/user-list-routing.module").then(m => m.UserListRoutingModule)
        },
        {
            path: "user-detail",
            loadChildren: () => import("./user-detail/user-detail-routing.module").then(m => m.UserDetailRoutingModule)
        },
        {
            path: "user-form",
            loadChildren: () => import("./user-form/user-form-routing.module").then(m => m.UserFormRoutingModule)
        },
        {
            path: "user-profile",
            loadChildren: () => import("./user-profile/user-profile-routing.module").then(m => m.UserProfileRoutingModule)
        },
        {
            path: "user-roles",
            loadChildren: () => import("./user-roles/user-roles-routing.module").then(m => m.UserRolesRoutingModule)
        },
        {
            path: "user-permissions",
            loadChildren: () => import("./user-permissions/user-permissions-routing.module").then(m => m.UserPermissionsRoutingModule)
        },
        {
            path: "user-activity",
            loadChildren: () => import("./user-activity/user-activity-routing.module").then(m => m.UserActivityRoutingModule)
        },
        {
            path: "user-groups",
            loadChildren: () => import("./user-groups/user-groups-routing.module").then(m => m.UserGroupsRoutingModule)
        },
        {
            path: "user-import",
            loadChildren: () => import("./user-import/user-import-routing.module").then(m => m.UserImportRoutingModule)
        },
        {
            path: "user-export",
            loadChildren: () => import("./user-export/user-export-routing.module").then(m => m.UserExportRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UsersRoutingModule {}
