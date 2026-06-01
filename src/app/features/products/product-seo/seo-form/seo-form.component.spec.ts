import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SeoFormComponent } from "./seo-form.component";

describe("SeoFormComponent", () => {
    let component: SeoFormComponent;
    let fixture: ComponentFixture<SeoFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SeoFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SeoFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
