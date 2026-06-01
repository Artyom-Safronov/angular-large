import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProfileSettingsFormComponent } from "./profile-settings-form.component";

describe("ProfileSettingsFormComponent", () => {
    let component: ProfileSettingsFormComponent;
    let fixture: ComponentFixture<ProfileSettingsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProfileSettingsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProfileSettingsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
