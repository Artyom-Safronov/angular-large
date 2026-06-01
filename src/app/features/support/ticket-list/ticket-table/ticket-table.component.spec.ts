import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TicketTableComponent } from "./ticket-table.component";

describe("TicketTableComponent", () => {
    let component: TicketTableComponent;
    let fixture: ComponentFixture<TicketTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TicketTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TicketTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
