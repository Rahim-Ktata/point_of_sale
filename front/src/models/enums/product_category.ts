export enum ProductCategory{
    appetizer = "appetizer",
    soup = "soup",
    salad = "salad",
    main = "main",
    pizza = "pizza",
    pasta = "pasta",
    sandwich = "sandwich",
    dessert = "dessert",
    side = "side"
}

export const product_categories =[
    {label: 'appetizer', value:ProductCategory.appetizer},
    {label: 'salad', value:ProductCategory.salad},
    {label: 'main', value:ProductCategory.main},
    {label: 'pizza', value:ProductCategory.pizza},
    {label: 'pasta', value:ProductCategory.pasta},
    {label: 'sandwich', value:ProductCategory.sandwich},
    {label: 'dessert', value:ProductCategory.dessert},
    {label: 'side', value:ProductCategory.side},
]

export const product_types_arr = Object.values(ProductCategory);
