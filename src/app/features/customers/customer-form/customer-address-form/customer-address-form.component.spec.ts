import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerAddressFormComponent } from "./customer-address-form.component";

describe("CustomerAddressFormComponent", () => {
    let component: CustomerAddressFormComponent;
    let fixture: ComponentFixture<CustomerAddressFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerAddressFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerAddressFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
