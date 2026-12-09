import { Component, signal, model, Output, EventEmitter, inject } from '@angular/core';
import { pattern, minLength, maxLength, email, form, FormField, required, minDate, maxDate, validate } from '@angular/forms/signals';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectButtonModule } from 'primeng/selectbutton';
import { MessageModule } from 'primeng/message';
import { MotionOptions } from '@primeuix/motion';
import { MessageService } from 'primeng/api';
import { Spinner } from '@primeicons/angular/spinner';
import { ToastModule } from 'primeng/toast';
import { Shared } from '../shared';
import { ProductCreateEntry } from '../../../models/interfaces/product';
import { ProductCategory } from '../../../models/enums/product_category';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { CloudUpload } from '@primeicons/angular/cloud-upload';
import { Times } from '@primeicons/angular/times';
import { ProductService } from '../../services/product_service/product-service';



@Component({
  imports: [
    Times,
    CloudUpload,
    FileUploadModule,
    TextareaModule,
    InputNumberModule,
    ToastModule,
    MessageModule,
    SelectButtonModule,
    DatePickerModule,
    SelectModule,
    ButtonModule,
    DialogModule,
    FormField,
    InputTextModule,
  ],
  selector: 'app-add-product-form',
  styleUrl: './add-product-form.css',
  templateUrl: './add-product-form.html',
})
export class AddProductForm {
  shared = Shared;

  constructor(
    private productService: ProductService,
  ){}


  loading = model<boolean>(false);
  @Output() notify = new EventEmitter();
  private messageService = inject(MessageService);
  showAddProductDialog = model<boolean>(false);



  // see: signal forms | signal forms valdiation ng official docs
  addProductModel = signal<ProductCreateEntry>({
    name : 'productX',
    category : ProductCategory.appetizer,
    unit_price : 10,
    description : '',
    image_link : '',
    qte_in_stock : 10
  });

  addProductForm = form(this.addProductModel,
    (schemaPath) => {
      required(schemaPath.name, {message: 'Name is required'});
      required(schemaPath.category, {message: 'Category is required'});
      required(schemaPath.unit_price, {message: 'Price is required'});
      required(schemaPath.qte_in_stock, {message: 'Quantity is required'});
    }
  );

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  addProduct(){
    this.messageService.add({
      severity: 'secondary',
      summary: 'Please wait...',
      detail: 'Adding product.',
      icon: 'pi pi-spinner pi-spin',
      key: 'promise',
      sticky: true
    });
        

    this.productService.addProduct(this.addProductModel()).subscribe({
      next: (data)=>{
        this.messageService.clear('promise');

        // a toast
        if(data.status_code == 200){
          this.messageService.add({ severity: 'success', summary: 'Added successfully', detail: data.detail });
        }
        else{
          this.messageService.add({ severity: 'error', summary: 'Something went wrong', detail: data.detail });
        }

        this.loading.set(true);
        // refresh table with new data
        this.notify.emit();
      },
      error: (error)=>{
        this.messageService.clear('promise');
        if(error.error.detail){
          this.messageService.add({ severity: 'error', summary: 'Something went wrong', detail: error.error.detail });
        }
        else
          this.messageService.add({ severity: 'error', summary: 'Something went wrong', detail: "We couldn’t complete the action." });
      }
    })
    this.showAddProductDialog.set(false);
  }
}
