import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { AbTestTableComponent } from "./ab-test-table.component";

describe("AbTestTableComponent", () => {
    let component: AbTestTableComponent;
    let fixture: ComponentFixture<AbTestTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AbTestTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(AbTestTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
