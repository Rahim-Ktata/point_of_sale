

from sqlalchemy import Column, Integer, String, DateTime, Enum, ForeignKey, func

from app.enums import ProductCategory
from ..database import Base


class Product(Base):
    __tablename__ = "product"

    id = Column(Integer, primary_key=True, nullable=False)
    name = Column(String, nullable=False)
    category = Column(Enum(ProductCategory), nullable=False)
    unit_price = Column(Integer, nullable=False)
    description = Column(String, nullable=False)
    image_link = Column(String, nullable=False)
    qte_in_stock = Column(Integer, nullable=False)