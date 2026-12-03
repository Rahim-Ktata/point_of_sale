import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { DeleteEmployeeResponse, EditEmployeeEntry, EditEmployeeOut, EmployeeCreate, EmployeePublic, EmployeeUploadResponse, GetAllEmployees, MatchyUploadEntry } from '../../../models/interfaces/employee';
import { back_base_url } from '../../utils';
import { ProductCategory } from '../../../models/enums/product_category';
import { GetAllProducts } from '../../../models/interfaces/product';

@Service()
export class ProductService {
  private http = inject(HttpClient);

  getProducts(skip:number, limit:number, filter: ProductCategory | null = null){
    // the <GetAllEmp> is useless, no verif or err, see Critical in docs
    return this.http.get<GetAllProducts>(back_base_url + 'stock/get_all_products', 
        filter?
        {
            params: {skip: skip, limit: limit, filter: filter},
        }
        :
        {
            params: {skip: skip, limit: limit},
        }
    );
  }

}
