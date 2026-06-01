import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { WebhookListComponent } from "./webhook-list.component";

describe("WebhookListComponent", () => {
    let component: WebhookListComponent;
    let fixture: ComponentFixture<WebhookListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [WebhookListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(WebhookListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
