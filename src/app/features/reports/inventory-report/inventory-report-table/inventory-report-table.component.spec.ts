import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InventoryReportTableComponent } from "./inventory-report-table.component";

describe("InventoryReportTableComponent", () => {
    let component: InventoryReportTableComponent;
    let fixture: ComponentFixture<InventoryReportTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InventoryReportTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InventoryReportTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
