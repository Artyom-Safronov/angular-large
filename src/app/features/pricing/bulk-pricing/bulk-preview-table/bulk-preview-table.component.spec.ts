import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BulkPreviewTableComponent } from "./bulk-preview-table.component";

describe("BulkPreviewTableComponent", () => {
    let component: BulkPreviewTableComponent;
    let fixture: ComponentFixture<BulkPreviewTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BulkPreviewTableComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BulkPreviewTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
