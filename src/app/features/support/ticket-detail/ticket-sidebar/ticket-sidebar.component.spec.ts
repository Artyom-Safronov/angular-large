import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TicketSidebarComponent } from "./ticket-sidebar.component";

describe("TicketSidebarComponent", () => {
    let component: TicketSidebarComponent;
    let fixture: ComponentFixture<TicketSidebarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TicketSidebarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TicketSidebarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
