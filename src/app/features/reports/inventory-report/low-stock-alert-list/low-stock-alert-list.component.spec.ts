import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { LowStockAlertListComponent } from "./low-stock-alert-list.component";

describe("LowStockAlertListComponent", () => {
    let component: LowStockAlertListComponent;
    let fixture: ComponentFixture<LowStockAlertListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LowStockAlertListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(LowStockAlertListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
