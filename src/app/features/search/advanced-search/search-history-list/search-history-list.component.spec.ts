import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SearchHistoryListComponent } from "./search-history-list.component";

describe("SearchHistoryListComponent", () => {
    let component: SearchHistoryListComponent;
    let fixture: ComponentFixture<SearchHistoryListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SearchHistoryListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SearchHistoryListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
