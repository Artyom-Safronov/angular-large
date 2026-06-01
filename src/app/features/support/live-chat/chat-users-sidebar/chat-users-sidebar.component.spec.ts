import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TranslateModule } from "@ngx-translate/core";
import { ChatUsersSidebarComponent } from "./chat-users-sidebar.component";

describe("ChatUsersSidebarComponent", () => {
    let component: ChatUsersSidebarComponent;
    let fixture: ComponentFixture<ChatUsersSidebarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ChatUsersSidebarComponent],
            imports: [TranslateModule.forRoot()]
        }).compileComponents();

        fixture = TestBed.createComponent(ChatUsersSidebarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
