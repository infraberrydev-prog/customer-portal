import { createWithEqualityFn } from "zustand/traditional";
import { BreadcrumbsItem } from "../../types/Global/Global";

export interface State {
  breadcrumbsItems: BreadcrumbsItem[] | null;
  setBreadcrumbsItems: (breadcrumbsItems: BreadcrumbsItem[] | null) => void;
}

export const useHeaderStore = createWithEqualityFn<State>((set) => ({
  breadcrumbsItems: null,
  setBreadcrumbsItems: (breadcrumbsItems: BreadcrumbsItem[] | null) =>
    set({ breadcrumbsItems }),
}));
