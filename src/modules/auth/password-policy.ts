import {
  ValidationError,
  type CollectionBeforeOperationHook,
  type CollectionBeforeValidateHook,
  type PayloadRequest,
} from "payload";

export const ADMIN_PASSWORD_MIN_LENGTH = 16;
export const ADMIN_PASSWORD_MAX_LENGTH = 128;

const predictablePasswordPattern =
  /^(?:(.{1,4})\1{2,}|(?:1234567890|0987654321|qwerty|password|admin|administrator|пароль|администратор)+)$/iu;

export const getAdminPasswordError = (value: unknown): string | null => {
  if (typeof value !== "string") {
    return "Введите пароль.";
  }

  const characterCount = [...value].length;

  if (characterCount < ADMIN_PASSWORD_MIN_LENGTH) {
    return `Пароль должен содержать не менее ${ADMIN_PASSWORD_MIN_LENGTH} символов.`;
  }

  if (characterCount > ADMIN_PASSWORD_MAX_LENGTH) {
    return `Пароль должен содержать не более ${ADMIN_PASSWORD_MAX_LENGTH} символов.`;
  }

  const normalized = value.normalize("NFKC").toLocaleLowerCase("ru-RU");
  const compact = normalized.replace(/[\s_-]+/gu, "");

  if (!compact || predictablePasswordPattern.test(compact)) {
    return "Пароль слишком предсказуем. Используйте уникальную парольную фразу или менеджер паролей.";
  }

  return null;
};

const assertAdminPassword = (value: unknown, req: PayloadRequest): void => {
  const message = getAdminPasswordError(value);

  if (!message) {
    return;
  }

  throw new ValidationError(
    {
      collection: "users",
      errors: [
        {
          label: "Пароль",
          message,
          path: "password",
        },
      ],
      req,
    },
    req.t,
  );
};

export const enforceAdminPasswordPolicy: CollectionBeforeValidateHook = ({
  data,
  req,
}) => {
  const password = data?.password;

  // An omitted password means the profile is being edited without changing it.
  if (typeof password === "undefined") {
    return data;
  }

  assertAdminPassword(password, req);

  return data;
};

export const enforceAdminPasswordPolicyOnReset: CollectionBeforeOperationHook<
  "users"
> = ({ args, operation, req }) => {
  if (operation !== "resetPassword") {
    return args;
  }

  assertAdminPassword(args.data.password, req);

  return args;
};
