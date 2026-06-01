import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxRateListComponent } from "./tax-rate-list.component";

describe("TaxRateListComponent", () => {
    let component: TaxRateListComponent;
    let fixture: ComponentFixture<TaxRateListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxRateListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxRateListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
