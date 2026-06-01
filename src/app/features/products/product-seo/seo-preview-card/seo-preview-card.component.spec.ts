import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SeoPreviewCardComponent } from "./seo-preview-card.component";

describe("SeoPreviewCardComponent", () => {
    let component: SeoPreviewCardComponent;
    let fixture: ComponentFixture<SeoPreviewCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SeoPreviewCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SeoPreviewCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
