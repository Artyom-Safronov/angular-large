import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InvoiceDiscountFormComponent } from "./invoice-discount-form.component";

describe("InvoiceDiscountFormComponent", () => {
    let component: InvoiceDiscountFormComponent;
    let fixture: ComponentFixture<InvoiceDiscountFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InvoiceDiscountFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InvoiceDiscountFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
