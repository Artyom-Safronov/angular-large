import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomerStatsPanelComponent } from "./customer-stats-panel.component";

describe("CustomerStatsPanelComponent", () => {
    let component: CustomerStatsPanelComponent;
    let fixture: ComponentFixture<CustomerStatsPanelComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomerStatsPanelComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomerStatsPanelComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
