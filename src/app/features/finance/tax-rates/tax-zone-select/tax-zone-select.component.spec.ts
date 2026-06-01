import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxZoneSelectComponent } from "./tax-zone-select.component";

describe("TaxZoneSelectComponent", () => {
    let component: TaxZoneSelectComponent;
    let fixture: ComponentFixture<TaxZoneSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxZoneSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxZoneSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
