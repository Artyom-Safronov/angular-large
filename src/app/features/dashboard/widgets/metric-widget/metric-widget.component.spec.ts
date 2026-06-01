import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MetricWidgetComponent } from "./metric-widget.component";

describe("MetricWidgetComponent", () => {
    let component: MetricWidgetComponent;
    let fixture: ComponentFixture<MetricWidgetComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MetricWidgetComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MetricWidgetComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
