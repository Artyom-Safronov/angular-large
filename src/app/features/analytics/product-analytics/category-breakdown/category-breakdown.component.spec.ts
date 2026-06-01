import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CategoryBreakdownComponent } from "./category-breakdown.component";

describe("CategoryBreakdownComponent", () => {
    let component: CategoryBreakdownComponent;
    let fixture: ComponentFixture<CategoryBreakdownComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CategoryBreakdownComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CategoryBreakdownComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
