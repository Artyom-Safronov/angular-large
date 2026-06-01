import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { InventoryTableComponent } from "./inventory-table.component";

describe("InventoryTableComponent", () => {
    let component: InventoryTableComponent;
    let fixture: ComponentFixture<InventoryTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [InventoryTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(InventoryTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
