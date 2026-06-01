import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PriceHistoryChartComponent } from "./price-history-chart.component";

describe("PriceHistoryChartComponent", () => {
    let component: PriceHistoryChartComponent;
    let fixture: ComponentFixture<PriceHistoryChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PriceHistoryChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PriceHistoryChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
