import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { KbListComponent } from "./kb-list/kb-list.component";

const routes: Routes = [
        { path: "", component: KbListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class KnowledgeBaseRoutingModule {}
