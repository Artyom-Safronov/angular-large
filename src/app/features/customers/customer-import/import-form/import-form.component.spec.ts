import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImportFormComponent } from "./import-form.component";

describe("ImportFormComponent", () => {
    let component: ImportFormComponent;
    let fixture: ComponentFixture<ImportFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImportFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
