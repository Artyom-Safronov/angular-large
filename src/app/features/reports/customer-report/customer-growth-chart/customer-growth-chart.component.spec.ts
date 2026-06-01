import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerGrowthChartComponent } from "./customer-growth-chart.component";

describe("CustomerGrowthChartComponent", () => {
    let component: CustomerGrowthChartComponent;
    let fixture: ComponentFixture<CustomerGrowthChartComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerGrowthChartComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerGrowthChartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
