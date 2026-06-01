import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TestimonialListComponent } from "./testimonial-list/testimonial-list.component";

const routes: Routes = [
        { path: "", component: TestimonialListComponent }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TestimonialsRoutingModule {}
