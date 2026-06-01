import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SecurityInfoCardComponent } from "./security-info-card/security-info-card.component";

const routes: Routes = [
        { path: "", component: SecurityInfoCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ProfileSecurityRoutingModule {}
