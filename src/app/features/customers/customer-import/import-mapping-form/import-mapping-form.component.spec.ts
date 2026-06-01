import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImportMappingFormComponent } from "./import-mapping-form.component";

describe("ImportMappingFormComponent", () => {
    let component: ImportMappingFormComponent;
    let fixture: ComponentFixture<ImportMappingFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportMappingFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImportMappingFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
