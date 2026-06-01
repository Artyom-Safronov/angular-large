import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KbSearchBarComponent } from "./kb-search-bar.component";

describe("KbSearchBarComponent", () => {
    let component: KbSearchBarComponent;
    let fixture: ComponentFixture<KbSearchBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KbSearchBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KbSearchBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
