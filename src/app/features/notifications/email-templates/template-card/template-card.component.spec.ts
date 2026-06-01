import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TemplateCardComponent } from "./template-card.component";

describe("TemplateCardComponent", () => {
    let component: TemplateCardComponent;
    let fixture: ComponentFixture<TemplateCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TemplateCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TemplateCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
