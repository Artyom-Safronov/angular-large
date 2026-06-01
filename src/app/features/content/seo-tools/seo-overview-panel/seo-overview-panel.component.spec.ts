import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SeoOverviewPanelComponent } from "./seo-overview-panel.component";

describe("SeoOverviewPanelComponent", () => {
    let component: SeoOverviewPanelComponent;
    let fixture: ComponentFixture<SeoOverviewPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SeoOverviewPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SeoOverviewPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
