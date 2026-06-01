import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { UploadQueueListComponent } from "./upload-queue-list.component";

describe("UploadQueueListComponent", () => {
    let component: UploadQueueListComponent;
    let fixture: ComponentFixture<UploadQueueListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UploadQueueListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(UploadQueueListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
