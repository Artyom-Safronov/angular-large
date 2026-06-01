import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AdvancedSearchFormComponent } from "./advanced-search-form.component";

describe("AdvancedSearchFormComponent", () => {
    let component: AdvancedSearchFormComponent;
    let fixture: ComponentFixture<AdvancedSearchFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AdvancedSearchFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AdvancedSearchFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
