import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { LoyaltyTiersListComponent } from "./loyalty-tiers-list.component";

describe("LoyaltyTiersListComponent", () => {
    let component: LoyaltyTiersListComponent;
    let fixture: ComponentFixture<LoyaltyTiersListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LoyaltyTiersListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(LoyaltyTiersListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
