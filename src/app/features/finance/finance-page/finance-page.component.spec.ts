import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FinancePageComponent } from "./finance-page.component";

describe("FinancePageComponent", () => {
    let component: FinancePageComponent;
    let fixture: ComponentFixture<FinancePageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FinancePageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FinancePageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
