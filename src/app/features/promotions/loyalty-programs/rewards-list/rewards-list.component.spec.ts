import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { RewardsListComponent } from "./rewards-list.component";

describe("RewardsListComponent", () => {
    let component: RewardsListComponent;
    let fixture: ComponentFixture<RewardsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [RewardsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(RewardsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
