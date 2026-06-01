import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { QuickStatsGridComponent } from "./quick-stats-grid.component";

describe("QuickStatsGridComponent", () => {
    let component: QuickStatsGridComponent;
    let fixture: ComponentFixture<QuickStatsGridComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [QuickStatsGridComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(QuickStatsGridComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
