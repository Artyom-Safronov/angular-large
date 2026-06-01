import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorProductApproveDialogComponent } from "./vendor-product-approve-dialog.component";

describe("VendorProductApproveDialogComponent", () => {
    let component: VendorProductApproveDialogComponent;
    let fixture: ComponentFixture<VendorProductApproveDialogComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorProductApproveDialogComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorProductApproveDialogComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
