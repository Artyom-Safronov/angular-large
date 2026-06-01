import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UserStatsPanelComponent } from "./user-stats-panel.component";

describe("UserStatsPanelComponent", () => {
    let component: UserStatsPanelComponent;
    let fixture: ComponentFixture<UserStatsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UserStatsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UserStatsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
