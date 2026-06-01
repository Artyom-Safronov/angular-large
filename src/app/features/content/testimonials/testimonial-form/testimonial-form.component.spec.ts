import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TestimonialFormComponent } from "./testimonial-form.component";

describe("TestimonialFormComponent", () => {
    let component: TestimonialFormComponent;
    let fixture: ComponentFixture<TestimonialFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestimonialFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TestimonialFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
