import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BackupCreateFormComponent } from "./backup-create-form.component";

describe("BackupCreateFormComponent", () => {
    let component: BackupCreateFormComponent;
    let fixture: ComponentFixture<BackupCreateFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BackupCreateFormComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BackupCreateFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
