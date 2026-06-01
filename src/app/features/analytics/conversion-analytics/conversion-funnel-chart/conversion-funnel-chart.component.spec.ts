import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ConversionFunnelChartComponent } from "./conversion-funnel-chart.component";

describe("ConversionFunnelChartComponent", () => {
    let component: ConversionFunnelChartComponent;
    let fixture: ComponentFixture<ConversionFunnelChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ConversionFunnelChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ConversionFunnelChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
