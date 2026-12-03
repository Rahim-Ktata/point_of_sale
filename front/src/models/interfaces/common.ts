
export interface Response{
    status_code: number | undefined ,
    detail: string
}


export interface PagedResponse extends Response{
    page_number: number
    page_size: number
    number_of_pages: number
    total_records: number
}
