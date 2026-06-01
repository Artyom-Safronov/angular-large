import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxFormComponent } from "./tax-form.component";

describe("TaxFormComponent", () => {
    let component: TaxFormComponent;
    let fixture: ComponentFixture<TaxFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
