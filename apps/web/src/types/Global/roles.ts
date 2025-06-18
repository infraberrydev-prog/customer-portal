export type UserRoleType = 1 | 2 | 3 | 4 | 5;

export const USER_ROLES_CONFIG: Record<
  UserRoleType,
  {
    id: UserRoleType;
    name: string;
  }
> = {
  1: {
    id: 1,
    name: "HR Admin",
  },
  2: {
    id: 2,
    name: "DEV",
  },
  3: {
    id: 3,
    name: "LGU Admin",
  },
  4: {
    id: 4,
    name: "LGU Member",
  },
  5: {
    id: 5,
    name: "Employee",
  },
};
// added UserRoleType[] for hotfix
export const ALLOWED_ADMIN_ROLES_ID: UserRoleType[] = [
  USER_ROLES_CONFIG[1].id,
  USER_ROLES_CONFIG[3].id,
];
