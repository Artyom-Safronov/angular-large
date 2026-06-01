import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TrackingInfoPanelComponent } from "./tracking-info-panel.component";

describe("TrackingInfoPanelComponent", () => {
    let component: TrackingInfoPanelComponent;
    let fixture: ComponentFixture<TrackingInfoPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TrackingInfoPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TrackingInfoPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
