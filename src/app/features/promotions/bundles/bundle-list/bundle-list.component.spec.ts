import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BundleListComponent } from "./bundle-list.component";

describe("BundleListComponent", () => {
    let component: BundleListComponent;
    let fixture: ComponentFixture<BundleListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BundleListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BundleListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
