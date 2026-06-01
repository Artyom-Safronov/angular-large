import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CreditNoteDetailComponent } from "./credit-note-detail.component";

describe("CreditNoteDetailComponent", () => {
    let component: CreditNoteDetailComponent;
    let fixture: ComponentFixture<CreditNoteDetailComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CreditNoteDetailComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CreditNoteDetailComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
