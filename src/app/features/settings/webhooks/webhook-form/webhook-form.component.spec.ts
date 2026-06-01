import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WebhookFormComponent } from "./webhook-form.component";

describe("WebhookFormComponent", () => {
    let component: WebhookFormComponent;
    let fixture: ComponentFixture<WebhookFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WebhookFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WebhookFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
