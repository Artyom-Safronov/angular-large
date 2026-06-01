import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SegmentsListComponent } from "./segments-list.component";

describe("SegmentsListComponent", () => {
    let component: SegmentsListComponent;
    let fixture: ComponentFixture<SegmentsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SegmentsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SegmentsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
