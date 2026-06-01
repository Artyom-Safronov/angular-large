import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ArticleFeedbackComponent } from "./article-feedback.component";

describe("ArticleFeedbackComponent", () => {
    let component: ArticleFeedbackComponent;
    let fixture: ComponentFixture<ArticleFeedbackComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ArticleFeedbackComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ArticleFeedbackComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
