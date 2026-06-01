import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductInfoComponent } from "./product-info.component";

describe("ProductInfoComponent", () => {
    let component: ProductInfoComponent;
    let fixture: ComponentFixture<ProductInfoComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductInfoComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductInfoComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
