import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BuilderCanvasComponent } from "./builder-canvas/builder-canvas.component";

const routes: Routes = [
        { path: "", component: BuilderCanvasComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class WorkflowBuilderRoutingModule {}
