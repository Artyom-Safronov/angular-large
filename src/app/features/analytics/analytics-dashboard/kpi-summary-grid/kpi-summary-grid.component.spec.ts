import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KpiSummaryGridComponent } from "./kpi-summary-grid.component";

describe("KpiSummaryGridComponent", () => {
    let component: KpiSummaryGridComponent;
    let fixture: ComponentFixture<KpiSummaryGridComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KpiSummaryGridComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KpiSummaryGridComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
