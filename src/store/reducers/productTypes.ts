import { Product } from "../../utils/types";


export type ProductState  = {
  items: Product[],
  loading: boolean,
  error: string | null,
  search: string;
}
