import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ChecklistItemComponent } from "./checklist-item/checklist-item.component";

const routes: Routes = [
        { path: "", component: ChecklistItemComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class OnboardingChecklistRoutingModule {}
