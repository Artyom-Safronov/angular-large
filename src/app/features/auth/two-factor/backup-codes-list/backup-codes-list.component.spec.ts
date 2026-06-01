import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BackupCodesListComponent } from "./backup-codes-list.component";

describe("BackupCodesListComponent", () => {
    let component: BackupCodesListComponent;
    let fixture: ComponentFixture<BackupCodesListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BackupCodesListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BackupCodesListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
