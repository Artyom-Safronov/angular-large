import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ReferralListComponent } from "./referral-list.component";

describe("ReferralListComponent", () => {
    let component: ReferralListComponent;
    let fixture: ComponentFixture<ReferralListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ReferralListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ReferralListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
