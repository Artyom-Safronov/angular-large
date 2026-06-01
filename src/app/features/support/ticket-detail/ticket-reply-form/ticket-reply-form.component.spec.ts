import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TicketReplyFormComponent } from "./ticket-reply-form.component";

describe("TicketReplyFormComponent", () => {
    let component: TicketReplyFormComponent;
    let fixture: ComponentFixture<TicketReplyFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TicketReplyFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TicketReplyFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
