import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { VoucherListComponent } from "./voucher-list.component";

describe("VoucherListComponent", () => {
    let component: VoucherListComponent;
    let fixture: ComponentFixture<VoucherListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [VoucherListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(VoucherListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
