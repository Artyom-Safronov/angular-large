import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShippingFormComponent } from "./shipping-form.component";

describe("ShippingFormComponent", () => {
    let component: ShippingFormComponent;
    let fixture: ComponentFixture<ShippingFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShippingFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShippingFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
