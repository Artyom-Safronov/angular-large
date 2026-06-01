import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CustomersPageComponent } from "./customers-page.component";

describe("CustomersPageComponent", () => {
    let component: CustomersPageComponent;
    let fixture: ComponentFixture<CustomersPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CustomersPageComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CustomersPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
