import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierFiltersComponent } from "./supplier-filters.component";

describe("SupplierFiltersComponent", () => {
    let component: SupplierFiltersComponent;
    let fixture: ComponentFixture<SupplierFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
