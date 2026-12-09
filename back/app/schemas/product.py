

from pydantic import BaseModel
from app.enums import ContractType, Gender, AccountStatus, Role
from datetime import date, datetime
from typing import List

from app.enums import ProductCategory
from app.models.employee import Employee
from app.schemas.common import MyBaseModel, PagedResponse, Response
from app.schemas.matchy import WrongCell


class ProductInDB(MyBaseModel):
    id : int
    name : str  
    category : ProductCategory
    unit_price : int
    description : str
    image_link : str
    qte_in_stock : int


class ProductPublic(ProductInDB):
    pass

class GetAllProducts(PagedResponse):
    products: List[ProductPublic]


class EditProductOut(Response):
    pass

class EditProductEntry(MyBaseModel):
    name : str  
    category : ProductCategory
    unit_price : int
    description : str
    qte_in_stock : int

class ProductCreateEntry(MyBaseModel):
    name : str  
    category : ProductCategory
    unit_price : int
    description : str
    image_link : str
    qte_in_stock : int

class ProductCreateResponse(Response):
    pass

class ProductDeleteResponse(Response):
    pass