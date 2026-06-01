import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TicketHeaderComponent } from "./ticket-header.component";

describe("TicketHeaderComponent", () => {
    let component: TicketHeaderComponent;
    let fixture: ComponentFixture<TicketHeaderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TicketHeaderComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TicketHeaderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
