import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { GoogleConfigFormComponent } from "./google-config-form/google-config-form.component";

const routes: Routes = [
        { path: "", component: GoogleConfigFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SocialIntegrationsRoutingModule {}
