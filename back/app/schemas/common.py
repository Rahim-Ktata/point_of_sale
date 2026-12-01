from pydantic import BaseModel

class MyBaseModel(BaseModel):
    class config:
        orm_mode = True

class Response(MyBaseModel):
    detail: str = ""
    status_code: int | None = None

class PagedResponse(Response):
    page_number: int
    page_size: int
    number_of_pages: int
    total_records: int
