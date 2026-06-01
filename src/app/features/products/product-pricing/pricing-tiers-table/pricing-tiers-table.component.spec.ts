import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PricingTiersTableComponent } from "./pricing-tiers-table.component";

describe("PricingTiersTableComponent", () => {
    let component: PricingTiersTableComponent;
    let fixture: ComponentFixture<PricingTiersTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PricingTiersTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PricingTiersTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
