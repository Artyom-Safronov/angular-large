import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PriceListTableComponent } from "./price-list-table.component";

describe("PriceListTableComponent", () => {
    let component: PriceListTableComponent;
    let fixture: ComponentFixture<PriceListTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PriceListTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PriceListTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
