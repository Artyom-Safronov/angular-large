import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { NotificationTypeBadgeComponent } from "./notification-type-badge.component";

describe("NotificationTypeBadgeComponent", () => {
    let component: NotificationTypeBadgeComponent;
    let fixture: ComponentFixture<NotificationTypeBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [NotificationTypeBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(NotificationTypeBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
