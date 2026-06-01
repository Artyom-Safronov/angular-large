import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { TaxClassesListComponent } from "./tax-classes-list.component";

describe("TaxClassesListComponent", () => {
    let component: TaxClassesListComponent;
    let fixture: ComponentFixture<TaxClassesListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TaxClassesListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(TaxClassesListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
