import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { LogoUploadZoneComponent } from "./logo-upload-zone.component";

describe("LogoUploadZoneComponent", () => {
    let component: LogoUploadZoneComponent;
    let fixture: ComponentFixture<LogoUploadZoneComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LogoUploadZoneComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(LogoUploadZoneComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
