import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShipmentFiltersComponent } from "./shipment-filters.component";

describe("ShipmentFiltersComponent", () => {
    let component: ShipmentFiltersComponent;
    let fixture: ComponentFixture<ShipmentFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShipmentFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShipmentFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
