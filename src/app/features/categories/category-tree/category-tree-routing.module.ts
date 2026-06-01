import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TreeNodeComponent } from "./tree-node/tree-node.component";

const routes: Routes = [
        { path: "", component: TreeNodeComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CategoryTreeRoutingModule {}
