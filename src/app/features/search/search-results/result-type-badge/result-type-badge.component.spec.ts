import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ResultTypeBadgeComponent } from "./result-type-badge.component";

describe("ResultTypeBadgeComponent", () => {
    let component: ResultTypeBadgeComponent;
    let fixture: ComponentFixture<ResultTypeBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ResultTypeBadgeComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ResultTypeBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
