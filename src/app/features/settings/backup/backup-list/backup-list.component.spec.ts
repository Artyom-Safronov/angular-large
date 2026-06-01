import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { BackupListComponent } from "./backup-list.component";

describe("BackupListComponent", () => {
    let component: BackupListComponent;
    let fixture: ComponentFixture<BackupListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [BackupListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(BackupListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
