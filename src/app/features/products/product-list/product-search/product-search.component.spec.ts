import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ProductSearchComponent } from "./product-search.component";

describe("ProductSearchComponent", () => {
    let component: ProductSearchComponent;
    let fixture: ComponentFixture<ProductSearchComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductSearchComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductSearchComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
