import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CategoryProductsCountComponent } from "./category-products-count.component";

describe("CategoryProductsCountComponent", () => {
    let component: CategoryProductsCountComponent;
    let fixture: ComponentFixture<CategoryProductsCountComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CategoryProductsCountComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CategoryProductsCountComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
