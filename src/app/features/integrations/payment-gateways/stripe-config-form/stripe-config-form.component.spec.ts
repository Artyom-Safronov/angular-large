import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { StripeConfigFormComponent } from "./stripe-config-form.component";

describe("StripeConfigFormComponent", () => {
    let component: StripeConfigFormComponent;
    let fixture: ComponentFixture<StripeConfigFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [StripeConfigFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(StripeConfigFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
