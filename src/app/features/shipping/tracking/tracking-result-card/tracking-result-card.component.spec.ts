import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TrackingResultCardComponent } from "./tracking-result-card.component";

describe("TrackingResultCardComponent", () => {
    let component: TrackingResultCardComponent;
    let fixture: ComponentFixture<TrackingResultCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TrackingResultCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TrackingResultCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
