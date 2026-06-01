import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MatrixCellComponent } from "./matrix-cell.component";

describe("MatrixCellComponent", () => {
    let component: MatrixCellComponent;
    let fixture: ComponentFixture<MatrixCellComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MatrixCellComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MatrixCellComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
