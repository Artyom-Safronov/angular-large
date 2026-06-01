import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UpsellsPanelComponent } from "./upsells-panel.component";

describe("UpsellsPanelComponent", () => {
    let component: UpsellsPanelComponent;
    let fixture: ComponentFixture<UpsellsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UpsellsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UpsellsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
