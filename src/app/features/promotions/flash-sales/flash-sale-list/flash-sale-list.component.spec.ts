import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FlashSaleListComponent } from "./flash-sale-list.component";

describe("FlashSaleListComponent", () => {
    let component: FlashSaleListComponent;
    let fixture: ComponentFixture<FlashSaleListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FlashSaleListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FlashSaleListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
