import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { EditorSidebarComponent } from "./editor-sidebar.component";

describe("EditorSidebarComponent", () => {
    let component: EditorSidebarComponent;
    let fixture: ComponentFixture<EditorSidebarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [EditorSidebarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(EditorSidebarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
