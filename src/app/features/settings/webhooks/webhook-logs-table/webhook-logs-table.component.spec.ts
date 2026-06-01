import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WebhookLogsTableComponent } from "./webhook-logs-table.component";

describe("WebhookLogsTableComponent", () => {
    let component: WebhookLogsTableComponent;
    let fixture: ComponentFixture<WebhookLogsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WebhookLogsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WebhookLogsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
