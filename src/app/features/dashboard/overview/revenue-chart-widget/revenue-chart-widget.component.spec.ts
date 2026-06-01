import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RevenueChartWidgetComponent } from "./revenue-chart-widget.component";

describe("RevenueChartWidgetComponent", () => {
    let component: RevenueChartWidgetComponent;
    let fixture: ComponentFixture<RevenueChartWidgetComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RevenueChartWidgetComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RevenueChartWidgetComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
