import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { KbCardComponent } from "./kb-card.component";

describe("KbCardComponent", () => {
    let component: KbCardComponent;
    let fixture: ComponentFixture<KbCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [KbCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(KbCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
