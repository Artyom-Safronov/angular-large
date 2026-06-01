import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RefundSummaryCardComponent } from "./refund-summary-card.component";

describe("RefundSummaryCardComponent", () => {
    let component: RefundSummaryCardComponent;
    let fixture: ComponentFixture<RefundSummaryCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RefundSummaryCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RefundSummaryCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
