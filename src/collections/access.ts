import type { Access } from "payload";

export const getPublicationReadAccess = (isAuthenticated: boolean) => {
  if (isAuthenticated) {
    return true as const;
  }

  return {
    _status: {
      equals: "published" as const,
    },
  };
};

export const authenticated: Access = ({ req: { user } }) => Boolean(user);

export const publicRead: Access = () => true;

export const publishedOrAuthenticated: Access = ({ req: { user } }) =>
  getPublicationReadAccess(Boolean(user));
