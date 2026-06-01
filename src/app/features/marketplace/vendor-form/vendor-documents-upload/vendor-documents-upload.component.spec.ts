import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VendorDocumentsUploadComponent } from "./vendor-documents-upload.component";

describe("VendorDocumentsUploadComponent", () => {
    let component: VendorDocumentsUploadComponent;
    let fixture: ComponentFixture<VendorDocumentsUploadComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VendorDocumentsUploadComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VendorDocumentsUploadComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
