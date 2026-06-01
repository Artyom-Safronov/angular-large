import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProgressBarCardComponent } from "./progress-bar-card.component";

describe("ProgressBarCardComponent", () => {
    let component: ProgressBarCardComponent;
    let fixture: ComponentFixture<ProgressBarCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProgressBarCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProgressBarCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
