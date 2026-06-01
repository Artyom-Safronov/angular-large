import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShippingPageComponent } from "./shipping-page.component";

describe("ShippingPageComponent", () => {
    let component: ShippingPageComponent;
    let fixture: ComponentFixture<ShippingPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShippingPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShippingPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
