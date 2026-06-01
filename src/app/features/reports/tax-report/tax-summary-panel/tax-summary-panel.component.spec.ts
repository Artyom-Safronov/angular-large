import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxSummaryPanelComponent } from "./tax-summary-panel.component";

describe("TaxSummaryPanelComponent", () => {
    let component: TaxSummaryPanelComponent;
    let fixture: ComponentFixture<TaxSummaryPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxSummaryPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxSummaryPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
