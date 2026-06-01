import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AddressCardComponent } from "./address-card.component";

describe("AddressCardComponent", () => {
    let component: AddressCardComponent;
    let fixture: ComponentFixture<AddressCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AddressCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AddressCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
