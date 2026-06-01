import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProfileTabsComponent } from "./profile-tabs.component";

describe("ProfileTabsComponent", () => {
    let component: ProfileTabsComponent;
    let fixture: ComponentFixture<ProfileTabsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProfileTabsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProfileTabsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
