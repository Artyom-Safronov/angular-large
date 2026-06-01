import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SalesReportTableComponent } from "./sales-report-table.component";

describe("SalesReportTableComponent", () => {
    let component: SalesReportTableComponent;
    let fixture: ComponentFixture<SalesReportTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SalesReportTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SalesReportTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
