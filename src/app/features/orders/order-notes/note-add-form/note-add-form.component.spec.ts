import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { NoteAddFormComponent } from "./note-add-form.component";

describe("NoteAddFormComponent", () => {
    let component: NoteAddFormComponent;
    let fixture: ComponentFixture<NoteAddFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [NoteAddFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(NoteAddFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
