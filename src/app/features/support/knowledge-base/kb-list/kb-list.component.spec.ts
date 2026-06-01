import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KbListComponent } from "./kb-list.component";

describe("KbListComponent", () => {
    let component: KbListComponent;
    let fixture: ComponentFixture<KbListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KbListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KbListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
