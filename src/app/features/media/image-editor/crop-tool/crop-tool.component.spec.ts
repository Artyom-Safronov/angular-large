import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { CropToolComponent } from "./crop-tool.component";

describe("CropToolComponent", () => {
    let component: CropToolComponent;
    let fixture: ComponentFixture<CropToolComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CropToolComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(CropToolComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
