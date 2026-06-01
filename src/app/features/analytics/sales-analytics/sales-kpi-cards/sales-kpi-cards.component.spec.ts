import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SalesKpiCardsComponent } from "./sales-kpi-cards.component";

describe("SalesKpiCardsComponent", () => {
    let component: SalesKpiCardsComponent;
    let fixture: ComponentFixture<SalesKpiCardsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SalesKpiCardsComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SalesKpiCardsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
