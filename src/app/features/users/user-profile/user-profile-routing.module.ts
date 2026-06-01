import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProfileHeaderComponent } from "./profile-header/profile-header.component";

const routes: Routes = [
        { path: "", component: ProfileHeaderComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserProfileRoutingModule {}
