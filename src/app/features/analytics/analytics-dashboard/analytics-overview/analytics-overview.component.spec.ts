import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AnalyticsOverviewComponent } from "./analytics-overview.component";

describe("AnalyticsOverviewComponent", () => {
    let component: AnalyticsOverviewComponent;
    let fixture: ComponentFixture<AnalyticsOverviewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AnalyticsOverviewComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AnalyticsOverviewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
