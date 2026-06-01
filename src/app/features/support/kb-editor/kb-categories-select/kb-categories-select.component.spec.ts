import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KbCategoriesSelectComponent } from "./kb-categories-select.component";

describe("KbCategoriesSelectComponent", () => {
    let component: KbCategoriesSelectComponent;
    let fixture: ComponentFixture<KbCategoriesSelectComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KbCategoriesSelectComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KbCategoriesSelectComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
