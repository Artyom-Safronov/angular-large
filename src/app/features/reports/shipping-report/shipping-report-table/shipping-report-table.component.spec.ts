import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShippingReportTableComponent } from "./shipping-report-table.component";

describe("ShippingReportTableComponent", () => {
    let component: ShippingReportTableComponent;
    let fixture: ComponentFixture<ShippingReportTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShippingReportTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShippingReportTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
