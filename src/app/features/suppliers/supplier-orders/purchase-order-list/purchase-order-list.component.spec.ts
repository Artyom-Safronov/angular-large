import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PurchaseOrderListComponent } from "./purchase-order-list.component";

describe("PurchaseOrderListComponent", () => {
    let component: PurchaseOrderListComponent;
    let fixture: ComponentFixture<PurchaseOrderListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PurchaseOrderListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PurchaseOrderListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
