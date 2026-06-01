import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImageUploadZoneComponent } from "./image-upload-zone.component";

describe("ImageUploadZoneComponent", () => {
    let component: ImageUploadZoneComponent;
    let fixture: ComponentFixture<ImageUploadZoneComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImageUploadZoneComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImageUploadZoneComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
