import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PriceListItemsTableComponent } from "./price-list-items-table.component";

describe("PriceListItemsTableComponent", () => {
    let component: PriceListItemsTableComponent;
    let fixture: ComponentFixture<PriceListItemsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PriceListItemsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PriceListItemsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
