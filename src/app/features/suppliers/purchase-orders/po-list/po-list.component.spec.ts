import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { PoListComponent } from "./po-list.component";

describe("PoListComponent", () => {
    let component: PoListComponent;
    let fixture: ComponentFixture<PoListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [PoListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(PoListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
