import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ZoneRatesTableComponent } from "./zone-rates-table.component";

describe("ZoneRatesTableComponent", () => {
    let component: ZoneRatesTableComponent;
    let fixture: ComponentFixture<ZoneRatesTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ZoneRatesTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ZoneRatesTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
