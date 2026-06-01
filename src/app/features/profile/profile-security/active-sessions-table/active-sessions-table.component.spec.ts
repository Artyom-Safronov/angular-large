import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ActiveSessionsTableComponent } from "./active-sessions-table.component";

describe("ActiveSessionsTableComponent", () => {
    let component: ActiveSessionsTableComponent;
    let fixture: ComponentFixture<ActiveSessionsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ActiveSessionsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ActiveSessionsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
