import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StepWelcomeComponent } from "./step-welcome/step-welcome.component";

const routes: Routes = [
        { path: "", component: StepWelcomeComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OnboardingStepsRoutingModule {}
