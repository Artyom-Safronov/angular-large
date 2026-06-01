import { Pipe, PipeTransform } from "@angular/core";
import moment from "moment";

@Pipe({ name: "momentFormat" })
export class MomentFormatPipe implements PipeTransform {
    transform(value: string | Date | null, format = "DD.MM.YYYY HH:mm"): string {
        if (!value) return "";
        return moment(value).format(format);
    }
}
