import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PnlSummaryCardComponent } from "./pnl-summary-card.component";

describe("PnlSummaryCardComponent", () => {
    let component: PnlSummaryCardComponent;
    let fixture: ComponentFixture<PnlSummaryCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PnlSummaryCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PnlSummaryCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
