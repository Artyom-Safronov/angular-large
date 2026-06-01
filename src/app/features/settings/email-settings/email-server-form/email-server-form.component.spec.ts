import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { EmailServerFormComponent } from "./email-server-form.component";

describe("EmailServerFormComponent", () => {
    let component: EmailServerFormComponent;
    let fixture: ComponentFixture<EmailServerFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EmailServerFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(EmailServerFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
