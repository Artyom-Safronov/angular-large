import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CreditNoteListComponent } from "./credit-note-list.component";

describe("CreditNoteListComponent", () => {
    let component: CreditNoteListComponent;
    let fixture: ComponentFixture<CreditNoteListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CreditNoteListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CreditNoteListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
