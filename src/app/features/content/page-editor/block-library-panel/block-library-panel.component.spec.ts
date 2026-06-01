import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BlockLibraryPanelComponent } from "./block-library-panel.component";

describe("BlockLibraryPanelComponent", () => {
    let component: BlockLibraryPanelComponent;
    let fixture: ComponentFixture<BlockLibraryPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BlockLibraryPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BlockLibraryPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
