import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { OauthStatusCardComponent } from "./oauth-status-card.component";

describe("OauthStatusCardComponent", () => {
    let component: OauthStatusCardComponent;
    let fixture: ComponentFixture<OauthStatusCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OauthStatusCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(OauthStatusCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
