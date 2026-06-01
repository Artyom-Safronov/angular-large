import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { NotificationPrefsFormComponent } from "./notification-prefs-form.component";

describe("NotificationPrefsFormComponent", () => {
    let component: NotificationPrefsFormComponent;
    let fixture: ComponentFixture<NotificationPrefsFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [NotificationPrefsFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(NotificationPrefsFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
