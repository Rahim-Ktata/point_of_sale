import { ProductCategory } from "../enums/product_category"
import { PagedResponse } from "./common"

export interface ProductInDB{
    id : number
    name : string 
    category : ProductCategory
    unit_price : number
    description : string
    image_link : string
}

export interface ProductPublic extends ProductInDB{}

export interface GetAllProducts extends PagedResponse{
    products: [ProductPublic]
}