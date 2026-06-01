import { Directive, OnDestroy, OnInit } from "@angular/core";
import { Subject } from "rxjs";

@Directive()
export abstract class BaseListComponent implements OnInit, OnDestroy {

    loading = false;
    items: unknown[] = [];
    total = 0;
    page = 0;
    limit = 25;

    protected destroy$ = new Subject<void>();

    ngOnInit(): void {
        this.load();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    abstract load(): void;

    onPageChange(event: { first: number; rows: number }): void {
        this.page = Math.floor(event.first / event.rows);
        this.limit = event.rows;
        this.load();
    }
}
