
import { Injectable } from '@angular/core';
import { FormPayload } from '../models/field.interface';

/**
 * Service to handle mock API interactions
 * Simulates network delay and server responses
 */
@Injectable({
  providedIn: 'root'
})
export class FormMockService {

  /**
   * Simulates a POST request to create a new form structure
   * @param data The form data to save
   * @returns A promise that resolves after a delay
   */
  saveForm(data: FormPayload): Promise<{ success: boolean; message: string; data: FormPayload }> {
    return new Promise((resolve) => {
      console.log('API POST Request:', JSON.stringify(data, null, 2));
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Form structure created successfully!',
          data
        });
      }, 1000); // 1 second delay
    });
  }

  /**
   * Simulates a PUT request to update an existing form structure
   * @param data The form data to update
   * @returns A promise that resolves after a delay
   */
  updateForm(data: FormPayload): Promise<{ success: boolean; message: string; data: FormPayload }> {
    return new Promise((resolve) => {
      console.log('API PUT Request:', JSON.stringify(data, null, 2));
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Form structure updated successfully!',
          data
        });
      }, 800);
    });
  }
}
