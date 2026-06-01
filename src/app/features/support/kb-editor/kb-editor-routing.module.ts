import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { KbArticleFormComponent } from "./kb-article-form/kb-article-form.component";

const routes: Routes = [
        { path: "", component: KbArticleFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class KbEditorRoutingModule {}
