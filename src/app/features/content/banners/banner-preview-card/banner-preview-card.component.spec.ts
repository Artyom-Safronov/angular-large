import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BannerPreviewCardComponent } from "./banner-preview-card.component";

describe("BannerPreviewCardComponent", () => {
    let component: BannerPreviewCardComponent;
    let fixture: ComponentFixture<BannerPreviewCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BannerPreviewCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BannerPreviewCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
