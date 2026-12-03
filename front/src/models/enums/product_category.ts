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

// export const product_types =[
//     {label: 'Male', value:Gender.MALE},
//     {label: 'Female', value:Gender.FEMALE},
// ]

export const product_types_arr = Object.values(ProductCategory);
