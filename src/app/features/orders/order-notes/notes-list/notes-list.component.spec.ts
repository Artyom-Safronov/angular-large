import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { NotesListComponent } from "./notes-list.component";

describe("NotesListComponent", () => {
    let component: NotesListComponent;
    let fixture: ComponentFixture<NotesListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [NotesListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(NotesListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
