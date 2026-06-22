export type CategoryType = {
  _id: string;
  name: string;
  farmerId: string;
};

export type categoryInitialState = {
  error: string | null;
  loading: boolean;
  categoryList: CategoryType[];
  categoryById: CategoryType | null;
};