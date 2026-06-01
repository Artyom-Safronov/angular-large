import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AdjustmentFormComponent } from "./adjustment-form.component";

describe("AdjustmentFormComponent", () => {
    let component: AdjustmentFormComponent;
    let fixture: ComponentFixture<AdjustmentFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AdjustmentFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AdjustmentFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
