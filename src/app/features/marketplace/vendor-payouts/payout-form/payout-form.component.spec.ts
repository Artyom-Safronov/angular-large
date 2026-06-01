import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PayoutFormComponent } from "./payout-form.component";

describe("PayoutFormComponent", () => {
    let component: PayoutFormComponent;
    let fixture: ComponentFixture<PayoutFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PayoutFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PayoutFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
