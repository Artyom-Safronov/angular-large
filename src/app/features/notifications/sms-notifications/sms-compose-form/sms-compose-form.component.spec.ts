import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SmsComposeFormComponent } from "./sms-compose-form.component";

describe("SmsComposeFormComponent", () => {
    let component: SmsComposeFormComponent;
    let fixture: ComponentFixture<SmsComposeFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SmsComposeFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SmsComposeFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
