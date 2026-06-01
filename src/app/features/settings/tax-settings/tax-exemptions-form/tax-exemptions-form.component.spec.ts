import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxExemptionsFormComponent } from "./tax-exemptions-form.component";

describe("TaxExemptionsFormComponent", () => {
    let component: TaxExemptionsFormComponent;
    let fixture: ComponentFixture<TaxExemptionsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxExemptionsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxExemptionsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
