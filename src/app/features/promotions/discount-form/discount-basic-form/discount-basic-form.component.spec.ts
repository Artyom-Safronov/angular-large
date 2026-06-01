import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { DiscountBasicFormComponent } from "./discount-basic-form.component";

describe("DiscountBasicFormComponent", () => {
    let component: DiscountBasicFormComponent;
    let fixture: ComponentFixture<DiscountBasicFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DiscountBasicFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(DiscountBasicFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
