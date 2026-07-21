export const usersSelector = (state) => state.users;

export const homeUsersSelector = (state) =>
  state.categories.items.slice(0, 4);