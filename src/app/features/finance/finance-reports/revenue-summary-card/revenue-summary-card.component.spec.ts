import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RevenueSummaryCardComponent } from "./revenue-summary-card.component";

describe("RevenueSummaryCardComponent", () => {
    let component: RevenueSummaryCardComponent;
    let fixture: ComponentFixture<RevenueSummaryCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RevenueSummaryCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RevenueSummaryCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
