import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TreeDragDropAreaComponent } from "./tree-drag-drop-area.component";

describe("TreeDragDropAreaComponent", () => {
    let component: TreeDragDropAreaComponent;
    let fixture: ComponentFixture<TreeDragDropAreaComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TreeDragDropAreaComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TreeDragDropAreaComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
