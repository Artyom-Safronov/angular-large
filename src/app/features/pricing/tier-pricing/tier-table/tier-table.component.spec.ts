import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TierTableComponent } from "./tier-table.component";

describe("TierTableComponent", () => {
    let component: TierTableComponent;
    let fixture: ComponentFixture<TierTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TierTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TierTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
