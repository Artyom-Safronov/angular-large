import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierProductListComponent } from "./supplier-product-list.component";

describe("SupplierProductListComponent", () => {
    let component: SupplierProductListComponent;
    let fixture: ComponentFixture<SupplierProductListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierProductListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierProductListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
