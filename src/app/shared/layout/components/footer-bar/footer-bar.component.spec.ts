import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FooterBarComponent } from "./footer-bar.component";

describe("FooterBarComponent", () => {
    let component: FooterBarComponent;
    let fixture: ComponentFixture<FooterBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FooterBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FooterBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
