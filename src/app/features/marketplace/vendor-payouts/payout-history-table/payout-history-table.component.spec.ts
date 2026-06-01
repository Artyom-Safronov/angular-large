import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PayoutHistoryTableComponent } from "./payout-history-table.component";

describe("PayoutHistoryTableComponent", () => {
    let component: PayoutHistoryTableComponent;
    let fixture: ComponentFixture<PayoutHistoryTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PayoutHistoryTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PayoutHistoryTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
