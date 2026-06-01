import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { EmailSentMessageComponent } from "./email-sent-message.component";

describe("EmailSentMessageComponent", () => {
    let component: EmailSentMessageComponent;
    let fixture: ComponentFixture<EmailSentMessageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EmailSentMessageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(EmailSentMessageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
