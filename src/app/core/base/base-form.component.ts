import { Directive, OnDestroy } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { Subject } from "rxjs";

@Directive()
export abstract class BaseFormComponent implements OnDestroy {

    form!: FormGroup;
    loading = false;
    isEditMode = false;

    protected destroy$ = new Subject<void>();

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    get isFormValid(): boolean {
        return this.form?.valid ?? false;
    }

    abstract initForm(): void;
    abstract onSubmit(): void;
}
