import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TrackingTimelineComponent } from "./tracking-timeline.component";

describe("TrackingTimelineComponent", () => {
    let component: TrackingTimelineComponent;
    let fixture: ComponentFixture<TrackingTimelineComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TrackingTimelineComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TrackingTimelineComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
