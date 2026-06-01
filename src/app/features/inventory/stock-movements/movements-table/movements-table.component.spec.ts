import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MovementsTableComponent } from "./movements-table.component";

describe("MovementsTableComponent", () => {
    let component: MovementsTableComponent;
    let fixture: ComponentFixture<MovementsTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MovementsTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MovementsTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
