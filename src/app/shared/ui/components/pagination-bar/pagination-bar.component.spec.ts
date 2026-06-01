import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PaginationBarComponent } from "./pagination-bar.component";

describe("PaginationBarComponent", () => {
    let component: PaginationBarComponent;
    let fixture: ComponentFixture<PaginationBarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PaginationBarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PaginationBarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
