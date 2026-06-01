import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { MatrixGroupHeaderComponent } from "./matrix-group-header.component";

describe("MatrixGroupHeaderComponent", () => {
    let component: MatrixGroupHeaderComponent;
    let fixture: ComponentFixture<MatrixGroupHeaderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MatrixGroupHeaderComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(MatrixGroupHeaderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
