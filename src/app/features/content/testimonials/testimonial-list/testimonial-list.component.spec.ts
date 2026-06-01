import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TestimonialListComponent } from "./testimonial-list.component";

describe("TestimonialListComponent", () => {
    let component: TestimonialListComponent;
    let fixture: ComponentFixture<TestimonialListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestimonialListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TestimonialListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
