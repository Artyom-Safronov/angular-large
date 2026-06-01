import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FlashSaleFormComponent } from "./flash-sale-form.component";

describe("FlashSaleFormComponent", () => {
    let component: FlashSaleFormComponent;
    let fixture: ComponentFixture<FlashSaleFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FlashSaleFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FlashSaleFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
