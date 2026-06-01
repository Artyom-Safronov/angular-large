import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { EmailTestPanelComponent } from "./email-test-panel.component";

describe("EmailTestPanelComponent", () => {
    let component: EmailTestPanelComponent;
    let fixture: ComponentFixture<EmailTestPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EmailTestPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(EmailTestPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
