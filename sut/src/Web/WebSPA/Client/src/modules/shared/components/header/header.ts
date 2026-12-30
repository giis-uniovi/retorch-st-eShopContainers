import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
    selector: 'esh-header',
    templateUrl: './header.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./header.scss']
})
export class Header {
    @Input()
    url: string;
}
