import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PoDetailCardComponent } from "./po-detail-card.component";

describe("PoDetailCardComponent", () => {
    let component: PoDetailCardComponent;
    let fixture: ComponentFixture<PoDetailCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PoDetailCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PoDetailCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
