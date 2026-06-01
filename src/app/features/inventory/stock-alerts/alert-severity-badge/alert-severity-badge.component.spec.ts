import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AlertSeverityBadgeComponent } from "./alert-severity-badge.component";

describe("AlertSeverityBadgeComponent", () => {
    let component: AlertSeverityBadgeComponent;
    let fixture: ComponentFixture<AlertSeverityBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AlertSeverityBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AlertSeverityBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
