import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TermsAgreementComponent } from "./terms-agreement.component";

describe("TermsAgreementComponent", () => {
    let component: TermsAgreementComponent;
    let fixture: ComponentFixture<TermsAgreementComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TermsAgreementComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TermsAgreementComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
