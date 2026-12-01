
from app import models, schemas, utils, crud
from fastapi import HTTPException
from sqlalchemy.orm import Session


def get_all_products(db: Session, skip: int = 0, limit: int = 100, filter: str = ''):
    try:
        if(filter == None):
            products_db =  db.query(models.Product).offset(skip).limit(limit).all()
        else: 
            products_db =  db.query(models.Product).filter(models.Product.category == filter).offset(skip).limit(limit).all()
        products_out = []
        for product in products_db:
            product_data = product.__dict__
            products_out.append(schemas.ProductPublic(**product_data))

        if(filter == None):
            total_records = db.query(models.Product).count()
        else:
            total_records =  db.query(models.Product).filter(models.Product.category == filter).count()

        number_of_pages = total_records // limit
        if(total_records % limit):number_of_pages+=1
    except Exception as e:
        crud.add_error(db=db,text=str(e))
        raise HTTPException(status_code=500, detail=utils.get_err_msg(str(e)))
    return schemas.GetAllProducts(
        page_number=(skip//limit)+1,
        page_size=limit,
        products=products_out,
        total_records=total_records,
        number_of_pages=number_of_pages,
        status_code=200,
        detail="products retrieved successfully"
    )


def get_product_by_id(db:Session,id:int):
    return db.query(models.Product).filter(models.Product.id == id).first()


def edit_product(product_id:int, entry:schemas.EditProductEntry, db:Session):

    # -------------- check product exist in db --------------------------------
    try:
        product_in_db= get_product_by_id(db=db,id=product_id)
    except Exception as e:
        crud.add_error(db=db, text=str(e))
        raise HTTPException(status_code=500, detail=utils.get_err_msg(str(e)))
    if not product_in_db:
        raise HTTPException(status_code=400, detail="Product doesn't exist")

    # --------------- update the product data -------------------------------------
    product_new_data = entry.model_dump()

    try:
        db.query(models.Product).filter(models.Product.id == product_id).update(
            product_new_data, synchronize_session=False
        )
        db.commit()
    except Exception as e:
        crud.add_error(db=db, text=str(e))
        raise HTTPException(status_code=500, detail=utils.get_err_msg(str(e)))

    return schemas.EditProductOut(detail="product data updated", status_code=200)


def create_product(db: Session, product: schemas.ProductCreateEntry):

    # model_dump : convert to dict
    product_data = product.model_dump()

    try:
        db_product = models.Product(**product_data)
        db.add(db_product)
        db.commit()

    except Exception as e:
        db.rollback()
        crud.add_error(db=db,text=str(e))
        raise HTTPException(status_code=400, detail=utils.get_err_msg(str(e)))

    return schemas.ProductCreateResponse(
        status_code=200,
        detail="Product added successfully"
    )