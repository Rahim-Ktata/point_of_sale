import { ProductCategory } from "../enums/product_category"
import { PagedResponse } from "./common"
import {Response} from "./common"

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

export interface EditProductOut extends Response{}

export interface EditProductEntry{
    name : string
    category : ProductCategory
    unit_price : number
    description : string
    qte_in_stock : number
}

export interface ProductCreateEntry{
    name : string
    category : ProductCategory
    unit_price : number
    description : string
    image_link : string
    qte_in_stock : number
}

export interface ProductCreateResponse extends Response{}

export interface ProductDeleteResponse extends Response{}