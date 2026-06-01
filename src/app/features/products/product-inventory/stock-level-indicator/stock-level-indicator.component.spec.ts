import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StockLevelIndicatorComponent } from "./stock-level-indicator.component";

describe("StockLevelIndicatorComponent", () => {
    let component: StockLevelIndicatorComponent;
    let fixture: ComponentFixture<StockLevelIndicatorComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StockLevelIndicatorComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StockLevelIndicatorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
