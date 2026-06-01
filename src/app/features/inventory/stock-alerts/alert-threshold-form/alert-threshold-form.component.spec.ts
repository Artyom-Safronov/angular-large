import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AlertThresholdFormComponent } from "./alert-threshold-form.component";

describe("AlertThresholdFormComponent", () => {
    let component: AlertThresholdFormComponent;
    let fixture: ComponentFixture<AlertThresholdFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AlertThresholdFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AlertThresholdFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
