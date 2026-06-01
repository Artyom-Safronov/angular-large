import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TemplateListComponent } from "./template-list.component";

describe("TemplateListComponent", () => {
    let component: TemplateListComponent;
    let fixture: ComponentFixture<TemplateListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TemplateListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TemplateListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
