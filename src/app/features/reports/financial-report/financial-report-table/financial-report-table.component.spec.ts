import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FinancialReportTableComponent } from "./financial-report-table.component";

describe("FinancialReportTableComponent", () => {
    let component: FinancialReportTableComponent;
    let fixture: ComponentFixture<FinancialReportTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FinancialReportTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FinancialReportTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
