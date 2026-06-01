import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierAddressFormComponent } from "./supplier-address-form.component";

describe("SupplierAddressFormComponent", () => {
    let component: SupplierAddressFormComponent;
    let fixture: ComponentFixture<SupplierAddressFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierAddressFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierAddressFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
