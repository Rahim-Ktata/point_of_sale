import { EditProductEntry, ProductCreateEntry } from '../../../models/interfaces/product';
import { ProductService } from '../../services/product_service/product-service';
import { Component, EventEmitter, inject, Input, model, OnChanges, Output, signal, SimpleChanges } from '@angular/core';
import { minLength, maxLength, pattern, email, form, FormField, required } from '@angular/forms/signals';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Shared } from '../shared';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ProductCategory } from '../../../models/enums/product_category';


import { DatePickerModule } from 'primeng/datepicker';
import { MessageModule } from 'primeng/message';
import { MotionOptions } from '@primeuix/motion';
import { Spinner } from '@primeicons/angular/spinner';
import { ToastModule } from 'primeng/toast';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { CloudUpload } from '@primeicons/angular/cloud-upload';
import { Times } from '@primeicons/angular/times';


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

    SelectButtonModule,
    SelectModule,
    ButtonModule,
    DialogModule,
    FormField,
    InputTextModule,
  ],
  selector: 'app-edit-product-form',
  styleUrl: './edit-product-form.css',
  templateUrl: './edit-product-form.html',
})
export class EditProductForm implements OnChanges{
  shared = Shared;

  constructor(
    private productService: ProductService,
  ){}


  ngOnChanges(changes: SimpleChanges): void {
    this.editProductModel.set({
      name : this.productCurData?.name,
      category : this.productCurData?.category,
      unit_price : this.productCurData?.unit_price,
      description : this.productCurData?.description,
      qte_in_stock : this.productCurData?.qte_in_stock,
    });
  }


  loading = model<boolean>(false);
  @Input() productCurData: any = undefined;
  @Output() notify = new EventEmitter();
  private messageService = inject(MessageService);
  showEditProductDialog = model<boolean>(false);



  // see: signal forms | signal forms valdiation ng official docs
  editProductModel = signal<EditProductEntry>({
    name : 'productX',
    category : ProductCategory.appetizer,
    unit_price : 10,
    description : '',
    qte_in_stock : 10
  });

  editProductForm = form(this.editProductModel,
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

  editProduct(){
    this.messageService.add({
      severity: 'secondary',
      summary: 'Please wait...',
      detail: 'Saving changes.',
      icon: 'pi pi-spinner pi-spin',
      key: 'promise',
      sticky: true
    });
        

    this.productService.editProduct(this.editProductModel(), this.productCurData.id).subscribe({
      next: (data)=>{
        this.messageService.clear('promise');

        // a toast
        if(data.status_code == 200){
          this.messageService.add({ severity: 'success', summary: 'Edited successfully', detail: data.detail });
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
    this.showEditProductDialog.set(false);
  }


  deleteProduct(){
    this.messageService.add({
      severity: 'secondary',
      summary: 'Please wait...',
      detail: 'Applying changes.',
      icon: 'pi pi-spinner pi-spin',
      key: 'promise',
      sticky: true
    });
        

    this.productService.deleteProduct(this.productCurData.id).subscribe({
      next: (data)=>{
        this.messageService.clear('promise');

        // a toast
        if(data.status_code == 200){
          this.messageService.add({ severity: 'success', summary: 'Deleted successfully', detail: data.detail });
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
    this.showEditProductDialog.set(false);
  }

}




