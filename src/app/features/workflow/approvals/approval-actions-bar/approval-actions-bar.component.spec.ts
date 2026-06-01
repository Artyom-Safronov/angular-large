import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ApprovalActionsBarComponent } from "./approval-actions-bar.component";

describe("ApprovalActionsBarComponent", () => {
    let component: ApprovalActionsBarComponent;
    let fixture: ComponentFixture<ApprovalActionsBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ApprovalActionsBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ApprovalActionsBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
