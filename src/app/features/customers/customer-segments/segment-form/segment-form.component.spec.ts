import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SegmentFormComponent } from "./segment-form.component";

describe("SegmentFormComponent", () => {
    let component: SegmentFormComponent;
    let fixture: ComponentFixture<SegmentFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SegmentFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SegmentFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
