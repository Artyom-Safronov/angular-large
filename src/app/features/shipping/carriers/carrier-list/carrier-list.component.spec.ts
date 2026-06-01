import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CarrierListComponent } from "./carrier-list.component";

describe("CarrierListComponent", () => {
    let component: CarrierListComponent;
    let fixture: ComponentFixture<CarrierListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CarrierListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CarrierListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
