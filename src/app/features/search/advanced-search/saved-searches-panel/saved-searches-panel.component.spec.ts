import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SavedSearchesPanelComponent } from "./saved-searches-panel.component";

describe("SavedSearchesPanelComponent", () => {
    let component: SavedSearchesPanelComponent;
    let fixture: ComponentFixture<SavedSearchesPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SavedSearchesPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SavedSearchesPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
