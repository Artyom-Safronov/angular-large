import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ApprovalDetailCardComponent } from "./approval-detail-card.component";

describe("ApprovalDetailCardComponent", () => {
    let component: ApprovalDetailCardComponent;
    let fixture: ComponentFixture<ApprovalDetailCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ApprovalDetailCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ApprovalDetailCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
