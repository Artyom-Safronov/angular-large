import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorProductsTableComponent } from "./vendor-products-table.component";

describe("VendorProductsTableComponent", () => {
    let component: VendorProductsTableComponent;
    let fixture: ComponentFixture<VendorProductsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorProductsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorProductsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
