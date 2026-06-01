import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { IntegrationCardComponent } from "./integration-card/integration-card.component";

const routes: Routes = [
        { path: "", component: IntegrationCardComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class IntegrationListRoutingModule {}
