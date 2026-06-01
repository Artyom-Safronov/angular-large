import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ActivityTimelineComponent } from "./activity-timeline/activity-timeline.component";

const routes: Routes = [
        { path: "", component: ActivityTimelineComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserActivityRoutingModule {}
