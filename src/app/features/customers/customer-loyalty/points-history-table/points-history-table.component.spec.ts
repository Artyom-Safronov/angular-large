import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PointsHistoryTableComponent } from "./points-history-table.component";

describe("PointsHistoryTableComponent", () => {
    let component: PointsHistoryTableComponent;
    let fixture: ComponentFixture<PointsHistoryTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PointsHistoryTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PointsHistoryTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
