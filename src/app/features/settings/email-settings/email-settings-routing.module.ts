import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { EmailServerFormComponent } from "./email-server-form/email-server-form.component";

const routes: Routes = [
        { path: "", component: EmailServerFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class EmailSettingsRoutingModule {}
