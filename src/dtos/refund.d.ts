type RefundAPIResponse = {
    id: string;
    userId: string;
    name: string;
    amount: number;
    category: CategoriesEnum
    user: {
        name: string
    }
}

type RefundsPaginationAPIResponse = {
    refunds: RefundAPIResponse[];
    pagination: {
        page: number;
        perPage: number;
        totalPages: number;
        totalRecords: number;
    }
}