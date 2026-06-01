import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AreaChartComponent } from "./area-chart.component";

describe("AreaChartComponent", () => {
    let component: AreaChartComponent;
    let fixture: ComponentFixture<AreaChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AreaChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AreaChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
