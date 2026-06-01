import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StepStoreSetupComponent } from "./step-store-setup.component";

describe("StepStoreSetupComponent", () => {
    let component: StepStoreSetupComponent;
    let fixture: ComponentFixture<StepStoreSetupComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StepStoreSetupComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StepStoreSetupComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
