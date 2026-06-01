import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SessionManagementTableComponent } from "./session-management-table.component";

describe("SessionManagementTableComponent", () => {
    let component: SessionManagementTableComponent;
    let fixture: ComponentFixture<SessionManagementTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SessionManagementTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SessionManagementTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
