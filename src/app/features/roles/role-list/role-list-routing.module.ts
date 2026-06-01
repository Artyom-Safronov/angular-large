import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RoleTableComponent } from "./role-table/role-table.component";

const routes: Routes = [
        { path: "", component: RoleTableComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RoleListRoutingModule {}
