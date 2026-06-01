import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProfitLossTableComponent } from "./profit-loss-table.component";

describe("ProfitLossTableComponent", () => {
    let component: ProfitLossTableComponent;
    let fixture: ComponentFixture<ProfitLossTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProfitLossTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProfitLossTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
