import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VoucherBalanceCardComponent } from "./voucher-balance-card.component";

describe("VoucherBalanceCardComponent", () => {
    let component: VoucherBalanceCardComponent;
    let fixture: ComponentFixture<VoucherBalanceCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VoucherBalanceCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VoucherBalanceCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
