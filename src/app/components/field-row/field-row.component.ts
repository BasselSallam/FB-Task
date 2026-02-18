
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { FieldType } from '../../models/field.interface';

/**
 * Component representing a single row in the form builder.
 * Handles validation logic based on selected 'type'.
 * Uses modern Angular Signals for Inputs and Outputs.
 */
@Component({
  selector: 'app-field-row',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './field-row.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FieldRowComponent implements OnInit, OnDestroy {
  
  /** Signal Input for the form group */
  group = input.required<FormGroup>();
  
  /** Signal Input for the row index */
  index = input.required<number>();
  
  /** Signal Output for remove action */
  remove = output<number>();
  
  /** Signal Output for change notification */
  change = output<void>();

  private destroy$ = new Subject<void>();

  /** 
   * Available options for the 'type' dropdown 
   */
  typeOptions: FieldType[] = ['string', 'number', 'boolean'];

  ngOnInit(): void {
    const currentGroup = this.group();

    // Monitor type changes to adjust validators and clear values
    currentGroup.get('type')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((newType: FieldType) => {
        this.updateValueValidators(newType);
        this.resetValue(newType);
        this.change.emit();
      });

    // Monitor value changes to update preview
    currentGroup.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.change.emit();
      });

    // Initial setup
    const currentType = currentGroup.get('type')?.value;
    this.updateValueValidators(currentType);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Updates validators for the 'value' control based on selected type
   * @param type The selected FieldType
   */
  private updateValueValidators(type: FieldType): void {
    const valueControl = this.group().get('value');
    if (!valueControl) return;

    valueControl.clearValidators();
    
    // Always required as per implicit requirements
    valueControl.addValidators(Validators.required);

    switch (type) {
      case 'string':
        // Constraint: max 100 characters
        valueControl.addValidators(Validators.maxLength(100));
        break;
      case 'number':
        // Constraint: max 1000
        valueControl.addValidators(Validators.max(1000));
        break;
      case 'boolean':
        // No specific validator needed for boolean select, just required
        break;
    }

    valueControl.updateValueAndValidity();
  }

  /**
   * Resets the value when type changes to prevent invalid data types
   * @param type The new FieldType
   */
  private resetValue(type: FieldType): void {
    const valueControl = this.group().get('value');
    if (type === 'boolean') {
      valueControl?.setValue(false); // Default to false/No
    } else {
      valueControl?.setValue('');
    }
  }

  /**
   * Helper to check if a control has errors.
   * Checks dirty OR touched to show errors while typing or after leaving field.
   */
  hasError(controlName: string, errorName: string): boolean {
    const control = this.group().get(controlName);
    return !!(control && control.hasError(errorName) && (control.dirty || control.touched));
  }
}
