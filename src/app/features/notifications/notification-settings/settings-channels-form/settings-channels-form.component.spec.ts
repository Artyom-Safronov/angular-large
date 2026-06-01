import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SettingsChannelsFormComponent } from "./settings-channels-form.component";

describe("SettingsChannelsFormComponent", () => {
    let component: SettingsChannelsFormComponent;
    let fixture: ComponentFixture<SettingsChannelsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SettingsChannelsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SettingsChannelsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
