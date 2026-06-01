import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FormFieldErrorComponent } from "./form-field-error.component";

describe("FormFieldErrorComponent", () => {
    let component: FormFieldErrorComponent;
    let fixture: ComponentFixture<FormFieldErrorComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FormFieldErrorComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FormFieldErrorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
