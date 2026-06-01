import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TestimonialRatingStarsComponent } from "./testimonial-rating-stars.component";

describe("TestimonialRatingStarsComponent", () => {
    let component: TestimonialRatingStarsComponent;
    let fixture: ComponentFixture<TestimonialRatingStarsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestimonialRatingStarsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TestimonialRatingStarsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
