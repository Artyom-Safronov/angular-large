import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AttributeValuesListComponent } from "./attribute-values-list.component";

describe("AttributeValuesListComponent", () => {
    let component: AttributeValuesListComponent;
    let fixture: ComponentFixture<AttributeValuesListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AttributeValuesListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AttributeValuesListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
