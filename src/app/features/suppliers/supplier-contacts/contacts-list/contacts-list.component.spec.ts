import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ContactsListComponent } from "./contacts-list.component";

describe("ContactsListComponent", () => {
    let component: ContactsListComponent;
    let fixture: ComponentFixture<ContactsListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ContactsListComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ContactsListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
