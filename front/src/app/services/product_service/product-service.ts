import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { DeleteEmployeeResponse, EditEmployeeEntry, EditEmployeeOut, EmployeeCreate, EmployeePublic, EmployeeUploadResponse, GetAllEmployees, MatchyUploadEntry } from '../../../models/interfaces/employee';
import { back_base_url } from '../../utils';
import { ProductCategory } from '../../../models/enums/product_category';
import { EditProductEntry, EditProductOut, GetAllProducts, ProductCreateEntry, ProductCreateResponse, ProductDeleteResponse } from '../../../models/interfaces/product';

@Service()
export class ProductService {
  private http = inject(HttpClient);

  getProducts(skip:number, limit:number, filter_name:string = "", filter_category: ProductCategory | null = null){
    // the <GetAllEmp> is useless, no verif or err, see Critical in docs
    let params;
    // doing this cuz can't pass null in params
    if(filter_category && filter_name!="")params={skip: skip, limit: limit, filter_category: filter_category, filter_name: filter_name};
    else if(filter_category)params= {skip: skip, limit: limit, filter_category: filter_category};
    else if(filter_name != "")params= {skip: skip, limit: limit, filter_name: filter_name}
    else params={skip: skip, limit: limit};

    return this.http.get<GetAllProducts>(back_base_url + 'stock/get_all_products', 
        {
            params: params,
        }
    );
  }

  addProduct(entry: ProductCreateEntry){
    return this.http.post<ProductCreateResponse>(back_base_url + 'stock/add_product', entry)
  }

  editProduct(entry: EditProductEntry, id:number){
    return this.http.patch<EditProductOut>(back_base_url + `stock/edit_product/${id}`, entry)
  }

  deleteProduct(id:number){
    return this.http.delete<ProductDeleteResponse>(back_base_url + `stock/delete_product/${id}`)
  }
}
