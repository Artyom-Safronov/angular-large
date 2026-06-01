import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BulkUploadZoneComponent } from "./bulk-upload-zone.component";

describe("BulkUploadZoneComponent", () => {
    let component: BulkUploadZoneComponent;
    let fixture: ComponentFixture<BulkUploadZoneComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BulkUploadZoneComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BulkUploadZoneComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
