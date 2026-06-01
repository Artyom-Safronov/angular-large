import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerBasicFormComponent } from "./customer-basic-form.component";

describe("CustomerBasicFormComponent", () => {
    let component: CustomerBasicFormComponent;
    let fixture: ComponentFixture<CustomerBasicFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerBasicFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerBasicFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
