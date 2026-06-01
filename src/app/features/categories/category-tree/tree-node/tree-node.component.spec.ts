import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TreeNodeComponent } from "./tree-node.component";

describe("TreeNodeComponent", () => {
    let component: TreeNodeComponent;
    let fixture: ComponentFixture<TreeNodeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TreeNodeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TreeNodeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
