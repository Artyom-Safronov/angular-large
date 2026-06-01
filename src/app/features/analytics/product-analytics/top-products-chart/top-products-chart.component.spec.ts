import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TopProductsChartComponent } from "./top-products-chart.component";

describe("TopProductsChartComponent", () => {
    let component: TopProductsChartComponent;
    let fixture: ComponentFixture<TopProductsChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TopProductsChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TopProductsChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
