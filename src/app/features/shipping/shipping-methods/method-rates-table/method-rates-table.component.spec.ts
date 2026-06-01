import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MethodRatesTableComponent } from "./method-rates-table.component";

describe("MethodRatesTableComponent", () => {
    let component: MethodRatesTableComponent;
    let fixture: ComponentFixture<MethodRatesTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MethodRatesTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MethodRatesTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
