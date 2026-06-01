import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductDescriptionEditorComponent } from "./product-description-editor.component";

describe("ProductDescriptionEditorComponent", () => {
    let component: ProductDescriptionEditorComponent;
    let fixture: ComponentFixture<ProductDescriptionEditorComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductDescriptionEditorComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductDescriptionEditorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
