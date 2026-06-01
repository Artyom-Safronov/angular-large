import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { GeneralFormComponent } from "./general-form.component";

describe("GeneralFormComponent", () => {
    let component: GeneralFormComponent;
    let fixture: ComponentFixture<GeneralFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [GeneralFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(GeneralFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
