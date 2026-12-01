
from pydantic import BaseModel
from app.enums import ContractType, Gender, AccountStatus, Role
from datetime import date, datetime
from typing import List

from app.models.employee import Employee
from app.schemas.common import MyBaseModel, PagedResponse, Response
from app.schemas.matchy import WrongCell


class EmployeeBase(MyBaseModel):
    first_name : str
    last_name : str
    email : str
    number : int
    birth_date : date
    address : str | None = None
    cnss_number : str | None = None
    contract_type : ContractType
    gender : Gender
    account_status : AccountStatus = AccountStatus.INACTIVE
    phone_number : str | None = None

class EmployeeInDB(EmployeeBase):
    id: int  
    password: str | None
    created_on: datetime
    roles: List[Role]


class EmployeePublic(EmployeeBase, Response):
    id: int
    created_on: datetime
    roles: List[Role]


class EmployeeCreate(EmployeeBase):
    # created_on : datetime
    roles: List[Role]


# class EmployeeUpdate(EmployeeBase):
#     # name: str | None = None
#     # age: int | None = None
#     # secret_name: str | None = None
#     pass


class EmployeeUploadResponse(Response):
    wrong_cells : List[WrongCell] = []
    errs : List[str] = []

class EditEmployeeOut(Response):
    pass

class EditEmployeeEntry(MyBaseModel):
    first_name : str
    last_name : str
    birth_date : date
    address : str | None = None
    cnss_number : str | None = None
    contract_type : ContractType
    gender : Gender
    account_status : AccountStatus = AccountStatus.INACTIVE
    phone_number : str | None = None
    roles: List[Role]


class GetAllEmployees(PagedResponse):
    employees: List[EmployeePublic]

class DeleteEmployeeResponse(Response):
    pass