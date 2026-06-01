import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RecentListComponent } from "./recent-list/recent-list.component";

const routes: Routes = [
        { path: "", component: RecentListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RecentRoutingModule {}
