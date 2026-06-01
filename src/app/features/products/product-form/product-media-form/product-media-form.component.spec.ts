import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductMediaFormComponent } from "./product-media-form.component";

describe("ProductMediaFormComponent", () => {
    let component: ProductMediaFormComponent;
    let fixture: ComponentFixture<ProductMediaFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductMediaFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductMediaFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
