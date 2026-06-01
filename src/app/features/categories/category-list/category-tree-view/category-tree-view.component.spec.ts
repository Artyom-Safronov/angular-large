import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CategoryTreeViewComponent } from "./category-tree-view.component";

describe("CategoryTreeViewComponent", () => {
    let component: CategoryTreeViewComponent;
    let fixture: ComponentFixture<CategoryTreeViewComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CategoryTreeViewComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CategoryTreeViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
