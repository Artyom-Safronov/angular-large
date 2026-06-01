import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SalesChartComponent } from "./sales-chart.component";

describe("SalesChartComponent", () => {
    let component: SalesChartComponent;
    let fixture: ComponentFixture<SalesChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SalesChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SalesChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
