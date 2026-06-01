import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ResultItemCardComponent } from "./result-item-card.component";

describe("ResultItemCardComponent", () => {
    let component: ResultItemCardComponent;
    let fixture: ComponentFixture<ResultItemCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ResultItemCardComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ResultItemCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
