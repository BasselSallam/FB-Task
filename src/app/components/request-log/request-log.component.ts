
import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormPayload } from '../../models/field.interface';

export interface RequestLog {
  method: 'POST' | 'PUT';
  timestamp: Date;
  payload: FormPayload;
}

@Component({
  selector: 'app-request-log',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './request-log.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RequestLogComponent {
  request = input<RequestLog | null>(null);
}
