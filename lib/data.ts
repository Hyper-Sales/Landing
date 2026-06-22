import { z } from "zod";
import { fromError, ValidationError } from "zod-validation-error";

// Data Processing
/**
 * Removes entries with invalid values (undefined, null)
 */
export function removeInvalid<T extends object>(
  object: T,
  schema?: z.ZodObject,
): Partial<T> {
  const newObject: Partial<T> = {};
  for (const key in object) {
    const value = object[key];
    if (value === undefined) {
      // Remove undefined values
      continue;
    }
    if (
      schema &&
      !isFieldIntanceOf(schema.shape[key], z.ZodNullable) &&
      value === null
    ) {
      // Remove non nullable Null values
      continue;
    }
    newObject[key] = value;
  }
  return newObject;
}

/**
 * Unwraps modifier/wrapper schemas (optional, nullable, default, and the
 * `.transform()` pipe) to reach the underlying core schema (object, array,
 * union, primitive, ...). `.refine()`/`.superRefine()` no longer wrap in v4, so
 * a refined schema already exposes its core type directly.
 */
function unwrapSchema(schema: z.ZodType): z.ZodType {
  let core = schema;
  while (
    core instanceof z.ZodOptional ||
    core instanceof z.ZodNullable ||
    core instanceof z.ZodDefault ||
    core instanceof z.ZodPipe
  ) {
    if (core instanceof z.ZodPipe) {
      core = core.in as z.ZodType;
    } else {
      core = core.unwrap() as z.ZodType;
    }
  }
  return core;
}

/**
 * Removes entries with empty values.
 *
 * The `schema` describes the object currently being processed. As we recurse
 * into nested objects/arrays we descend into the matching field schema, so the
 * nullable/empty-string checks always consult the correct field — not the
 * top-level schema. Fields the schema doesn't describe are left untouched.
 */
export function removeEmpty<T extends object>(
  object: T,
  schema?: z.ZodType,
) {
  const core = schema ? unwrapSchema(schema) : undefined;
  const objectSchema = core instanceof z.ZodObject ? core : undefined;

  const newObject: { [key: string]: unknown } = {};
  for (const key in object) {
    const value = object[key];
    const fieldSchema = objectSchema?.shape[key] as z.ZodType | undefined;

    if (Array.isArray(value)) {
      const fieldCore = fieldSchema ? unwrapSchema(fieldSchema) : undefined;
      const elementSchema =
        fieldCore instanceof z.ZodArray
          ? (fieldCore.element as z.ZodType)
          : undefined;
      newObject[key] = value.map((item) =>
        item instanceof Object ? removeEmpty(item, elementSchema) : item,
      ) as typeof value;
      continue;
    } else if (value instanceof Object) {
      newObject[key] = removeEmpty(value, fieldSchema) as typeof value;
      continue;
    }

    // Remove non nullable Null values
    if (
      fieldSchema !== undefined &&
      !isFieldIntanceOf(fieldSchema, z.ZodNullable) &&
      value === null
    ) {
      continue;
    }

    // Set nullable empty strings to null
    if (
      fieldSchema !== undefined &&
      isFieldIntanceOf(fieldSchema, z.ZodNullable) &&
      value === ""
    ) {
      newObject[key] = null;
      continue;
    }

    // Remove undefined values
    if (value === undefined) {
      continue;
    }

    newObject[key] = value;
  }
  return newObject;
}

// Schema Processing
export function getFieldDetails(field: z.ZodType) {
  const required = !(
    field instanceof z.ZodOptional || field instanceof z.ZodDefault
  );
  const defaultValue =
    field instanceof z.ZodDefault ? field._def.defaultValue : undefined;
  const coreField = getCoreField(field);

  let values: unknown[] | undefined = undefined;
  if (coreField instanceof z.ZodEnum) {
    values = coreField.options;
  }
  return {
    required,
    defaultValue,
    coreField,
    values,
  };
}

/**
 * Returns default value for a given schema
 */
export function getDefaultFromSchema<T extends z.ZodType>(
  schema: T,
): z.infer<T> {
  return computeDefault(schema) as z.infer<T>;
}

function computeDefault(schema: z.ZodType): unknown {
  // Nullable or optional
  if (schema instanceof z.ZodNullable || schema instanceof z.ZodOptional) {
    return computeDefault(schema.unwrap() as z.ZodType);
  }

  // Object
  if (schema instanceof z.ZodObject) {
    const shape = schema.shape;
    const result: Record<string, unknown> = {};
    for (const key in shape) {
      result[key] = computeDefault(shape[key] as z.ZodType);
    }
    return result;
  }

  // Default value
  if (schema instanceof z.ZodDefault) {
    return schema._def.defaultValue;
  }

  if (schema instanceof z.ZodBoolean) return false;
  if (schema instanceof z.ZodArray) return [];

  return undefined;
}

/**
 * Returns the core field of a given field
 */
export function getCoreField(field: z.ZodType): z.ZodType {
  let coreField: z.ZodType = field;
  while (
    coreField instanceof z.ZodOptional ||
    coreField instanceof z.ZodNullable ||
    coreField instanceof z.ZodDefault
  ) {
    coreField = coreField.unwrap() as z.ZodType;
  }
  return coreField;
}

/** */
export function isFieldIntanceOf(
  field: z.ZodType,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  type: any,
): boolean {
  let coreField: z.ZodType = field;
  while (
    coreField instanceof z.ZodOptional ||
    coreField instanceof z.ZodNullable ||
    coreField instanceof z.ZodDefault
  ) {
    if (coreField instanceof type) {
      return true;
    }
    coreField = coreField.unwrap() as z.ZodType;
  }
  return coreField instanceof type;
}

// Validation
/**
 * Schemas usable with `validate`: a plain object schema, or one derived from it
 * via `.refine`/`.superRefine` (which keep the object type) or `.transform`
 * (which produces a `ZodPipe` whose input side is the object).
 */
type ObjectLikeSchema = z.ZodType<object, object>;

/**
 * Reaches the underlying object schema so `removeEmpty` can read its `.shape`.
 * `.refine`/`.superRefine` no longer wrap in v4, so the schema is already a
 * `ZodObject`; `.transform` wraps it in a `ZodPipe`, whose input side (`.in`)
 * is the object schema.
 */
function getObjectSchema(schema: z.ZodType): z.ZodObject | undefined {
  if (schema instanceof z.ZodObject) return schema;
  if (schema instanceof z.ZodPipe)
    return getObjectSchema(schema.in as z.ZodType);
  return undefined;
}

/**
 * Validates data against a schema
 * returns validation result, valid data and error
 */
export default function validate<T extends ObjectLikeSchema>(
  schema: T,
  data: object,
): {
  validation: z.ZodSafeParseResult<z.infer<T>>;
  validData?: z.TypeOf<T>;
  fieldErrors?: Record<keyof z.infer<T>, string[]>;
  error?: ValidationError;
} {
  const objectSchema = getObjectSchema(schema);
  const cleaned = objectSchema ? removeEmpty(data, objectSchema) : data;
  const validation = schema.safeParse(cleaned);

  const validData = validation.success ? validation.data : undefined;
  const fieldErrors = validation.success
    ? undefined
    : (z.flattenError(validation.error).fieldErrors as Record<
        keyof z.infer<T>,
        string[]
      >);
  const error = validation.success ? undefined : fromError(validation.error);

  return { validation, validData, fieldErrors, error };
}

/**
 * Validates an array of data against a schema
 * returns valid data and errors
 */
export function validateAll<T extends ObjectLikeSchema>(
  schema: T,
  data: object[],
): {
  validData: z.TypeOf<T>[];
  fieldErrors?: Record<keyof z.infer<T>, string[]>[];
  errors: ValidationError[];
} {
  const validations = data.map((item) => validate(schema, item));

  const validData = validations
    .map((v) => v.validData)
    .filter((data) => data !== undefined);

  const fieldErrors = validations
    .map((v) => v.fieldErrors)
    .filter((errors) => errors !== undefined);

  const errors = validations
    .map((v) => v.error)
    .filter((error) => error !== undefined);

  return { validData, fieldErrors, errors };
}
