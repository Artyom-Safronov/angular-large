import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AutocompleteFieldComponent } from "./autocomplete-field.component";

describe("AutocompleteFieldComponent", () => {
    let component: AutocompleteFieldComponent;
    let fixture: ComponentFixture<AutocompleteFieldComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AutocompleteFieldComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AutocompleteFieldComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
