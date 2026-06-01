import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PostEditorFormComponent } from "./post-editor-form/post-editor-form.component";

const routes: Routes = [
        { path: "", component: PostEditorFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BlogEditorRoutingModule {}
