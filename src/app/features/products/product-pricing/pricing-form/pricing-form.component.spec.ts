import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PricingFormComponent } from "./pricing-form.component";

describe("PricingFormComponent", () => {
    let component: PricingFormComponent;
    let fixture: ComponentFixture<PricingFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PricingFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PricingFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
