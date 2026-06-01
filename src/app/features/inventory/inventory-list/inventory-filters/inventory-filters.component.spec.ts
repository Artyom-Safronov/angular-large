import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InventoryFiltersComponent } from "./inventory-filters.component";

describe("InventoryFiltersComponent", () => {
    let component: InventoryFiltersComponent;
    let fixture: ComponentFixture<InventoryFiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InventoryFiltersComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InventoryFiltersComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
