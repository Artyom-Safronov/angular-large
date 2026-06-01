import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SalesReportChartComponent } from "./sales-report-chart.component";

describe("SalesReportChartComponent", () => {
    let component: SalesReportChartComponent;
    let fixture: ComponentFixture<SalesReportChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SalesReportChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SalesReportChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
