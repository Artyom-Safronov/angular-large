import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StockHistoryChartComponent } from "./stock-history-chart.component";

describe("StockHistoryChartComponent", () => {
    let component: StockHistoryChartComponent;
    let fixture: ComponentFixture<StockHistoryChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StockHistoryChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StockHistoryChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
