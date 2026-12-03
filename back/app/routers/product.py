
from fastapi import FastAPI, File, UploadFile
from fastapi import APIRouter, Depends
from app.dependencies import DbDep, OauthDep
from app import crud, schemas, utils, enums

router = APIRouter(
    prefix='/stock',
    tags=["Stock"]
)


@router.get("/get_all_products", response_model=schemas.GetAllProducts)
def get_products(db:DbDep, current_emp: OauthDep, skip: int =0, limit: int =15, filter: enums.ProductCategory | None = None):
    return crud.get_all_products(db=db, skip=skip, limit=limit, filter=filter)

@router.patch("/edit_product/{product_id}", response_model=schemas.EditProductOut)
def edit_product(product_id: int, entry: schemas.EditProductEntry, db:DbDep, current_emp: OauthDep):
    return crud.edit_product(
        product_id=product_id,
        entry= entry,
        db=db
    )


@router.post("/add_product", response_model=schemas.ProductCreateResponse)
def add_product(product: schemas.ProductCreateEntry, db: DbDep, current_emp: OauthDep):
    return crud.create_product(db=db, product=product)




@router.post("/files/")
async def create_file(file: bytes = File()):
    return {"file_size": len(file)}


@router.post("/uploadfile/")
async def create_upload_file(file: UploadFile):
    return {"filename": file.filename}
