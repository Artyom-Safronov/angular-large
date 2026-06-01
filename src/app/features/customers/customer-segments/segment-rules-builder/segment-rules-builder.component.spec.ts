import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { SegmentRulesBuilderComponent } from "./segment-rules-builder.component";

describe("SegmentRulesBuilderComponent", () => {
    let component: SegmentRulesBuilderComponent;
    let fixture: ComponentFixture<SegmentRulesBuilderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [SegmentRulesBuilderComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(SegmentRulesBuilderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
