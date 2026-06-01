import { Component, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { Toast } from "primeng/toast";
import { ConfirmDialog } from "primeng/confirmdialog";
import { RouterOutlet } from "@angular/router";

@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: ["./app.component.css"],
    imports: [Toast, ConfirmDialog, RouterOutlet]
})
export class AppComponent implements OnInit {

    constructor(private translate: TranslateService) {}

    ngOnInit(): void {
        this.translate.addLangs(["en", "ru"]);
        this.translate.setDefaultLang("en");
        this.translate.use("en");
    }
}
