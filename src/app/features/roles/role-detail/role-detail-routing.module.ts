import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RoleInfoCardComponent } from "./role-info-card/role-info-card.component";

const routes: Routes = [
        { path: "", component: RoleInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RoleDetailRoutingModule {}
