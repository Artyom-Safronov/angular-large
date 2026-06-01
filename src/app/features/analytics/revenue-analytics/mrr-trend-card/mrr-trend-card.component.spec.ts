import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MrrTrendCardComponent } from "./mrr-trend-card.component";

describe("MrrTrendCardComponent", () => {
    let component: MrrTrendCardComponent;
    let fixture: ComponentFixture<MrrTrendCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MrrTrendCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MrrTrendCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
