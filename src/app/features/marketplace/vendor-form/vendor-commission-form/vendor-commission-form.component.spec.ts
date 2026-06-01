import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorCommissionFormComponent } from "./vendor-commission-form.component";

describe("VendorCommissionFormComponent", () => {
    let component: VendorCommissionFormComponent;
    let fixture: ComponentFixture<VendorCommissionFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorCommissionFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorCommissionFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
