import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AttributeFormComponent } from "./attribute-form.component";

describe("AttributeFormComponent", () => {
    let component: AttributeFormComponent;
    let fixture: ComponentFixture<AttributeFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AttributeFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AttributeFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
