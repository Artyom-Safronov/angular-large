import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { WidgetContainerComponent } from "./widget-container/widget-container.component";

const routes: Routes = [
        { path: "", component: WidgetContainerComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class WidgetsRoutingModule {}
