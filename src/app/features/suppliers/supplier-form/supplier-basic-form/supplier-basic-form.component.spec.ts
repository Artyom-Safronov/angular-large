import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SupplierBasicFormComponent } from "./supplier-basic-form.component";

describe("SupplierBasicFormComponent", () => {
    let component: SupplierBasicFormComponent;
    let fixture: ComponentFixture<SupplierBasicFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SupplierBasicFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SupplierBasicFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
