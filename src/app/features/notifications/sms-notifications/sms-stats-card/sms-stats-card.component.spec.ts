import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SmsStatsCardComponent } from "./sms-stats-card.component";

describe("SmsStatsCardComponent", () => {
    let component: SmsStatsCardComponent;
    let fixture: ComponentFixture<SmsStatsCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SmsStatsCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SmsStatsCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
