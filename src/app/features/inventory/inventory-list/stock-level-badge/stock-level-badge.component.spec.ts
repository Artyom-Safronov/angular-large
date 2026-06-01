import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StockLevelBadgeComponent } from "./stock-level-badge.component";

describe("StockLevelBadgeComponent", () => {
    let component: StockLevelBadgeComponent;
    let fixture: ComponentFixture<StockLevelBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StockLevelBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StockLevelBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
