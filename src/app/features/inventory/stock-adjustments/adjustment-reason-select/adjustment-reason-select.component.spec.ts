import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AdjustmentReasonSelectComponent } from "./adjustment-reason-select.component";

describe("AdjustmentReasonSelectComponent", () => {
    let component: AdjustmentReasonSelectComponent;
    let fixture: ComponentFixture<AdjustmentReasonSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AdjustmentReasonSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AdjustmentReasonSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
