import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TrackingMapComponent } from "./tracking-map.component";

describe("TrackingMapComponent", () => {
    let component: TrackingMapComponent;
    let fixture: ComponentFixture<TrackingMapComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TrackingMapComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TrackingMapComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
