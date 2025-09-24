import { Component, input } from "@angular/core";

@Component({
    selector: 'pg-button',
    templateUrl: './button.component.html',
})
export class PgButton {
    value = input<string>('');
}