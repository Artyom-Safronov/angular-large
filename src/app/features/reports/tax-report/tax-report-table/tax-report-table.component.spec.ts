import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxReportTableComponent } from "./tax-report-table.component";

describe("TaxReportTableComponent", () => {
    let component: TaxReportTableComponent;
    let fixture: ComponentFixture<TaxReportTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxReportTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxReportTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
