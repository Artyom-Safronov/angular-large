import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TrackingFormComponent } from "./tracking-form.component";

describe("TrackingFormComponent", () => {
    let component: TrackingFormComponent;
    let fixture: ComponentFixture<TrackingFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TrackingFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TrackingFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
