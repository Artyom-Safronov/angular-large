import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TicketMessagesThreadComponent } from "./ticket-messages-thread.component";

describe("TicketMessagesThreadComponent", () => {
    let component: TicketMessagesThreadComponent;
    let fixture: ComponentFixture<TicketMessagesThreadComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TicketMessagesThreadComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TicketMessagesThreadComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
