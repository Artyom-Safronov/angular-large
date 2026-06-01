import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AttachmentUploadComponent } from "./attachment-upload.component";

describe("AttachmentUploadComponent", () => {
    let component: AttachmentUploadComponent;
    let fixture: ComponentFixture<AttachmentUploadComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AttachmentUploadComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AttachmentUploadComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
