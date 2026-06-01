import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TwoFactorFormComponent } from "./two-factor-form.component";

describe("TwoFactorFormComponent", () => {
    let component: TwoFactorFormComponent;
    let fixture: ComponentFixture<TwoFactorFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TwoFactorFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TwoFactorFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
