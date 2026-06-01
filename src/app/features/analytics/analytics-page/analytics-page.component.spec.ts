import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AnalyticsPageComponent } from "./analytics-page.component";

describe("AnalyticsPageComponent", () => {
    let component: AnalyticsPageComponent;
    let fixture: ComponentFixture<AnalyticsPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AnalyticsPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AnalyticsPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
