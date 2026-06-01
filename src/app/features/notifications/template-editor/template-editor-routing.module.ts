import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { EditorToolbarComponent } from "./editor-toolbar/editor-toolbar.component";

const routes: Routes = [
        { path: "", component: EditorToolbarComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TemplateEditorRoutingModule {}
