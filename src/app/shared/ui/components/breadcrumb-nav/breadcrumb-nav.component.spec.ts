import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BreadcrumbNavComponent } from "./breadcrumb-nav.component";

describe("BreadcrumbNavComponent", () => {
    let component: BreadcrumbNavComponent;
    let fixture: ComponentFixture<BreadcrumbNavComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BreadcrumbNavComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BreadcrumbNavComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
