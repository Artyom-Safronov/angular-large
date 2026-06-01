import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { OnboardingPageComponent } from "./onboarding-page/onboarding-page.component";

const routes: Routes = [
        { path: "", pathMatch: "full", component: OnboardingPageComponent },
        {
            path: "onboarding-steps",
            loadChildren: () => import("./onboarding-steps/onboarding-steps-routing.module").then(m => m.OnboardingStepsRoutingModule)
        },
        {
            path: "onboarding-checklist",
            loadChildren: () => import("./onboarding-checklist/onboarding-checklist-routing.module").then(m => m.OnboardingChecklistRoutingModule)
        }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OnboardingRoutingModule {}
