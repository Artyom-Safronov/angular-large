import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AvatarUploadZoneComponent } from "./avatar-upload-zone.component";

describe("AvatarUploadZoneComponent", () => {
    let component: AvatarUploadZoneComponent;
    let fixture: ComponentFixture<AvatarUploadZoneComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AvatarUploadZoneComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AvatarUploadZoneComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
