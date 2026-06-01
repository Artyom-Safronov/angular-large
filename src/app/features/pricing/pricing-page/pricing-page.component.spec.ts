import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PricingPageComponent } from "./pricing-page.component";

describe("PricingPageComponent", () => {
    let component: PricingPageComponent;
    let fixture: ComponentFixture<PricingPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PricingPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PricingPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
