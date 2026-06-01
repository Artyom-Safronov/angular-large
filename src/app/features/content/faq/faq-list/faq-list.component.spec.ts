import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { FaqListComponent } from "./faq-list.component";

describe("FaqListComponent", () => {
    let component: FaqListComponent;
    let fixture: ComponentFixture<FaqListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FaqListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(FaqListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
