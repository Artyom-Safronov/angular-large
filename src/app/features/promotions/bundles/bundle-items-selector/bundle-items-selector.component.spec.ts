import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BundleItemsSelectorComponent } from "./bundle-items-selector.component";

describe("BundleItemsSelectorComponent", () => {
    let component: BundleItemsSelectorComponent;
    let fixture: ComponentFixture<BundleItemsSelectorComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BundleItemsSelectorComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BundleItemsSelectorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
