import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UserInfoCardComponent } from "./user-info-card/user-info-card.component";

const routes: Routes = [
        { path: "", component: UserInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserDetailRoutingModule {}
