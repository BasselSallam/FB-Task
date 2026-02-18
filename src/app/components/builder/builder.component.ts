
import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormArray, FormGroup, Validators } from '@angular/forms';
import { FormMockService } from '../../services/form-mock.service';
import { FieldRowComponent } from '../field-row/field-row.component';
import { FormPayload } from '../../models/field.interface';
import { RequestLogComponent, RequestLog } from '../request-log/request-log.component';

/**
 * Main component for the Dynamic Form Builder.
 * Manages the FormArray and handles save operations.
 */
@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FieldRowComponent, RequestLogComponent],
  templateUrl: './builder.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BuilderComponent {
  private fb = inject(FormBuilder);
  private formService = inject(FormMockService);

  /** Signal to track loading state during API calls */
  isSaving = signal<boolean>(false);
  
  /** Signal to store the last request details instead of live preview */
  lastRequest = signal<RequestLog | null>(null);

  /** Internal flag to simulate Edit Mode (switches from POST to PUT) */
  private isEditMode = false;

  /**
   * Main form group containing the array of fields
   */
  dynamicForm: FormGroup = this.fb.group({
    fields: this.fb.array([])
  });

  /**
   * Getter for the FormArray for easier access in template
   */
  get fieldsArray(): FormArray {
    return this.dynamicForm.get('fields') as FormArray;
  }

  /**
   * Adds a new field to the form array.
   * Initializes with default values: empty name, string type.
   */
  addField(): void {
    const fieldGroup = this.fb.group({
      fieldName: ['', [Validators.required, Validators.minLength(2)]],
      type: ['string', Validators.required],
      value: [''] // Validators will be set dynamically in the child component
    });

    this.fieldsArray.push(fieldGroup);
  }

  /**
   * Removes a field at a specific index
   * @param index Index of the field to remove
   */
  removeField(index: number): void {
    this.fieldsArray.removeAt(index);
  }

  /**
   * Handles the form submission
   * Validates the form and calls the mock service
   */
  async onSave(): Promise<void> {
    if (this.dynamicForm.invalid) {
      this.dynamicForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    const payload: FormPayload = this.dynamicForm.getRawValue();

    try {
      let response;
      if (this.isEditMode) {
        // Update existing form (PUT)
        response = await this.formService.updateForm(payload);
        this.lastRequest.set({
          method: 'PUT',
          timestamp: new Date(),
          payload
        });
      } else {
        // Create new form (POST)
        response = await this.formService.saveForm(payload);
        this.lastRequest.set({
          method: 'POST',
          timestamp: new Date(),
          payload
        });
        // Enable edit mode for subsequent saves
        this.isEditMode = true;
      }
      
      alert(response.message);
    } catch (error) {
      console.error('Error saving form', error);
    } finally {
      this.isSaving.set(false);
    }
  }
}
