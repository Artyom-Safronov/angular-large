import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ImportMappingComponent } from "./import-mapping.component";

describe("ImportMappingComponent", () => {
    let component: ImportMappingComponent;
    let fixture: ComponentFixture<ImportMappingComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ImportMappingComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ImportMappingComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
