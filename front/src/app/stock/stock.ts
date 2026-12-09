import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { UserEdit } from '@primeicons/angular/user-edit';
import { Trash } from '@primeicons/angular/trash';
import { SkeletonModule } from 'primeng/skeleton';
import { Plus } from '@primeicons/angular/plus';
import { IdCard } from '@primeicons/angular/id-card';
import { ButtonModule } from 'primeng/button';
import { FormControl } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { ReactiveFormsModule} from '@angular/forms';
import { Search } from '@primeicons/angular/search';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { LabelModule } from 'primeng/label';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
// import { EmployeeService } from '../../services/employee_service/employee-service';
import { TagModule } from 'primeng/tag';
import { DataViewModule } from 'primeng/dataview';
import { ProductService } from '../services/product_service/product-service';
import { ProductCategory } from '../../models/enums/product_category';
import { Pencil } from '@primeicons/angular/pencil';
import { PenToSquare } from '@primeicons/angular/pen-to-square';
import { Box } from '@primeicons/angular/box';
import { MenuItem } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { Tag } from '@primeicons/angular/tag';
import { RadioButton } from 'primeng/radiobutton';
import { Times } from '@primeicons/angular/times';
import { AddProductForm } from './add-product-form/add-product-form';
import { Shared } from './shared';
import { EditProductForm } from './edit-product-form/edit-product-form';


@Component({
  imports: [
    Times,
    SelectModule,
    Tag,
    Box,
    PenToSquare,
    Pencil,
    DataViewModule,
    TagModule,
    ToastModule,
    FormsModule,
    LabelModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    Search,
    ReactiveFormsModule,
    ButtonModule,
    IdCard,
    TableModule,
    UserEdit,
    Trash,
    SkeletonModule,
    Plus,
    RadioButton,
    AddProductForm,
    EditProductForm
],
  selector: 'app-stock',
  styleUrl: './stock.css',
  templateUrl: './stock.html',
  providers: [MessageService]

})

export class Stock implements OnInit{
  shared = Shared;
  products = signal<any>([]);
  productService = inject(ProductService);
  loading = signal<boolean>(true) ;
  total_records: number=5;
  categoryFilter = signal<ProductCategory | null>(null);

  showAddProductDialog: boolean = false;
  showEditProductDialog: boolean = false;


  nameCtrl = new FormControl('');

  products_db : any;
  refresh = signal<boolean>(false) ;
  first: number = 0;
  rows: number = 10;
  name_substr: string = "";
  no_filter_results: boolean = false;

  showDeleteEmpDialog: boolean = false;
  showImportEmpsDialog: boolean = false;

  productCurData :any;
  private messageService = inject(MessageService);


  constructor(
    // private employeeService: EmployeeService,
    // private employeeService: EmployeeService,
  ){
    effect(()=>{
        this.getProducts(0,this.rows,this.nameCtrl.value?this.nameCtrl.value:"",this.categoryFilter())
    })
  }

  ngOnInit(): void {
    // https://medium.com/@ggrokz/understanding-value-changes-in-rxjs-in-angular-258e64a884bd

    this.nameCtrl.valueChanges
      .subscribe(
        val => {
          this.loading.set(true);
        }
      )

    this.nameCtrl.valueChanges
      .pipe(debounceTime(1000))
      .subscribe(value => {
        if(value == null)value = "";
        this.name_substr = value;
        this.getProducts(0,this.rows,value,this.categoryFilter())
        this.loading.set(false);
      });

    this.getProducts(0,15)
  }


  getProducts(skip:number, limit:number, filter_name:string= "", filter_category:ProductCategory | null = null):void{
    // this.loading.set(true);
    this.productService.getProducts(skip,limit,filter_name,filter_category).subscribe({
      next : (data)=>{
          this.products_db = data;
          this.products.set(this.products_db.products);
          this.loading.set(false);
          this.total_records = this.products_db.total_records;
          this.no_filter_results = ((filter_category != null || filter_name != "") && this.products_db.products.length == 0);
        },
      error : (error) => {
        this.messageService.add({ severity: 'error', summary: 'Something went wrong', detail: "We couldn’t fetch the products list." });
        this.loading.set(false)
      }
    }
    )
  }


  // items=
  //   [
  //     // { label: 'Any', value: null },
  //     { label: 'Appetizer', value: ProductCategory.appetizer },
  //     { label: 'Salad', value: ProductCategory.salad },
  //     { label: 'Main', value: ProductCategory.main },
  //     { label: 'Sandwich', value: ProductCategory.sandwich },
  //     { label: 'Dessert', value: ProductCategory.dessert },
  //     { label: 'Pasta', value: ProductCategory.pasta },
  //   ]

  addProduct(){
    this.showAddProductDialog=true;
  }

  onNotify(){
    // refresh the table
    this.getProducts(this.first, this.rows, this.name_substr, this.categoryFilter());
  }

  pageChange(event:any){
    this.first = event.first;
    this.rows = event.rows;
    this.getProducts(this.first, this.rows, this.name_substr, this.categoryFilter());
  }


  getSeverity(qte:number){
    if(qte>10) return 'secondary';
    if(qte>0) return 'warn';
    return 'danger';
  }

  // choosing different page in pagination triggers new api call
  // when having 10000 entries loading all at once is slow => limit
  // pageChange(event:any){
  //   this.first = event.first;
  //   this.rows = event.rows;
  //   this.getEmployees(event.first, event.rows, this.name_substr);
  // }

  // editEmp(employee: any){
  //   // copy so the display doesn't change
  //   // this.empCurData = structuredClone(employee);
  //   this.empCurData = employee;
  //   this.showEditEmpDialog = true;
  // }

  // addEmp(){
  //   this.showAddEmpDialog = true;
  // }


  // deleteEmp(employee: any){
  //   this.empCurData = employee;
  //   this.showDeleteEmpDialog = true;
  // }

  // onNotify(){
  //   // refresh the table
  //   this.getEmployees(this.first, this.rows, this.name_substr);
  // }
  // importEmployees(){
  //   this.showImportEmpsDialog = true;
  // }
  deleteProduct(product :any){}
  editProduct(product: any){
    this.productCurData = product;
    this.showEditProductDialog = true;
  }
}