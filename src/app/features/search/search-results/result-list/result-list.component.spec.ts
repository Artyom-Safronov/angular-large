import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ResultListComponent } from "./result-list.component";

describe("ResultListComponent", () => {
    let component: ResultListComponent;
    let fixture: ComponentFixture<ResultListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ResultListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ResultListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
