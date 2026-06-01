import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FavoritesListComponent } from "./favorites-list.component";

describe("FavoritesListComponent", () => {
    let component: FavoritesListComponent;
    let fixture: ComponentFixture<FavoritesListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FavoritesListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FavoritesListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
