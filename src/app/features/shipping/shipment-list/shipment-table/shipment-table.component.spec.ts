import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ShipmentTableComponent } from "./shipment-table.component";

describe("ShipmentTableComponent", () => {
    let component: ShipmentTableComponent;
    let fixture: ComponentFixture<ShipmentTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ShipmentTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ShipmentTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
