import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ExpenseCategorySelectComponent } from "./expense-category-select.component";

describe("ExpenseCategorySelectComponent", () => {
    let component: ExpenseCategorySelectComponent;
    let fixture: ComponentFixture<ExpenseCategorySelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ExpenseCategorySelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ExpenseCategorySelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
