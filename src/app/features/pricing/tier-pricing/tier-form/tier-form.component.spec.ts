import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TierFormComponent } from "./tier-form.component";

describe("TierFormComponent", () => {
    let component: TierFormComponent;
    let fixture: ComponentFixture<TierFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TierFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TierFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
