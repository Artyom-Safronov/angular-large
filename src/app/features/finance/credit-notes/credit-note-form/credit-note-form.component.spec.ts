import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CreditNoteFormComponent } from "./credit-note-form.component";

describe("CreditNoteFormComponent", () => {
    let component: CreditNoteFormComponent;
    let fixture: ComponentFixture<CreditNoteFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CreditNoteFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CreditNoteFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
