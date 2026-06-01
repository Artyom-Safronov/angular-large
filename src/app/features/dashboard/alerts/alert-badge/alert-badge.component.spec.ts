import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AlertBadgeComponent } from "./alert-badge.component";

describe("AlertBadgeComponent", () => {
    let component: AlertBadgeComponent;
    let fixture: ComponentFixture<AlertBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AlertBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AlertBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
