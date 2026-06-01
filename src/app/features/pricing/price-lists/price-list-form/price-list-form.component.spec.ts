import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PriceListFormComponent } from "./price-list-form.component";

describe("PriceListFormComponent", () => {
    let component: PriceListFormComponent;
    let fixture: ComponentFixture<PriceListFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PriceListFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PriceListFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
