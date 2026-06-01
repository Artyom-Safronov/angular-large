import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CategoryParentSelectComponent } from "./category-parent-select.component";

describe("CategoryParentSelectComponent", () => {
    let component: CategoryParentSelectComponent;
    let fixture: ComponentFixture<CategoryParentSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CategoryParentSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CategoryParentSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
