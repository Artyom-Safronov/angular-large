import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TrafficSourcesTableComponent } from "./traffic-sources-table.component";

describe("TrafficSourcesTableComponent", () => {
    let component: TrafficSourcesTableComponent;
    let fixture: ComponentFixture<TrafficSourcesTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TrafficSourcesTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TrafficSourcesTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
