import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShippingLabelPrintComponent } from "./shipping-label-print.component";

describe("ShippingLabelPrintComponent", () => {
    let component: ShippingLabelPrintComponent;
    let fixture: ComponentFixture<ShippingLabelPrintComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShippingLabelPrintComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShippingLabelPrintComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
