import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CountFormComponent } from "./count-form/count-form.component";

const routes: Routes = [
        { path: "", component: CountFormComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class StockCountRoutingModule {}
