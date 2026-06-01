import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductBasicFormComponent } from "./product-basic-form.component";

describe("ProductBasicFormComponent", () => {
    let component: ProductBasicFormComponent;
    let fixture: ComponentFixture<ProductBasicFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductBasicFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductBasicFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
