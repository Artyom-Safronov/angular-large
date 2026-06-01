import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ReviewsSummaryStarsComponent } from "./reviews-summary-stars.component";

describe("ReviewsSummaryStarsComponent", () => {
    let component: ReviewsSummaryStarsComponent;
    let fixture: ComponentFixture<ReviewsSummaryStarsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ReviewsSummaryStarsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ReviewsSummaryStarsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
