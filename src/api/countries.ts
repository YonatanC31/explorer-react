import type { CountryDetail } from "../types/country-detail";

type ErrorKind =
  "network" | "http" | "json" | "format" | "not-found" | "invalid-code";

export class CountryRequestError extends Error {
  constructor(
    message: string,
    public readonly kind: ErrorKind,
  ) {
    super(message);
    this.name = "CountryRequestError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}
function optionalString(value: unknown): boolean {
  return value == null || isString(value);
}
function optionalArray(
  value: unknown,
  check: (item: unknown) => boolean,
): boolean {
  return value == null || (Array.isArray(value) && value.every(check));
}

function isCountryDetail(value: unknown): value is CountryDetail {
  if (!isRecord(value) || !isRecord(value.names) || !isRecord(value.codes))
    return false;
  if (!isString(value.names.common) || !value.names.common.trim()) return false;
  if (!isString(value.codes.alpha_2) || !/^[A-Z]{2}$/.test(value.codes.alpha_2))
    return false;
  if (!optionalString(value.region) || !optionalString(value.subregion))
    return false;
  if (
    value.population != null &&
    (typeof value.population !== "number" ||
      !Number.isFinite(value.population) ||
      value.population < 0)
  )
    return false;
  if (
    value.flag != null &&
    (!isRecord(value.flag) ||
      !optionalString(value.flag.url_svg) ||
      !optionalString(value.flag.description))
  )
    return false;
  if (
    !optionalArray(
      value.capitals,
      (item) => isRecord(item) && isString(item.name),
    )
  )
    return false;
  if (
    !optionalArray(value.tlds, isString) ||
    !optionalArray(value.borders, isString)
  )
    return false;
  if (
    !optionalArray(
      value.currencies,
      (item) =>
        isRecord(item) &&
        isString(item.code) &&
        isString(item.name) &&
        optionalString(item.symbol),
    )
  )
    return false;
  if (
    !optionalArray(
      value.languages,
      (item) =>
        isRecord(item) &&
        isString(item.name) &&
        optionalString(item.native_name),
    )
  )
    return false;
  if (value.names.native != null) {
    if (
      !isRecord(value.names.native) ||
      !Object.values(value.names.native).every(
        (item) =>
          isRecord(item) &&
          optionalString(item.common) &&
          optionalString(item.official),
      )
    )
      return false;
  }
  return true;
}

export function parseCountries(value: unknown): CountryDetail[] {
  if (!Array.isArray(value) || !value.every(isCountryDetail)) {
    throw new CountryRequestError(
      "El archivo de países no tiene el formato esperado.",
      "format",
    );
  }
  const codes = value.map((country) => country.codes.alpha_2);
  if (new Set(codes).size !== codes.length)
    throw new CountryRequestError(
      "El archivo contiene códigos de país repetidos.",
      "format",
    );
  return value;
}

let cachedCountries: CountryDetail[] | undefined;

async function loadCountries(signal?: AbortSignal): Promise<CountryDetail[]> {
  if (signal?.aborted)
    throw new DOMException("Solicitud cancelada", "AbortError");
  if (cachedCountries) return cachedCountries;
  try {
    const response = await fetch(
      `${import.meta.env.BASE_URL}data/countries.json`,
      { signal },
    );
    if (!response.ok)
      throw new CountryRequestError(
        `No se pudieron cargar los países (HTTP ${response.status}).`,
        "http",
      );
    const data: unknown = await response.json();
    if (signal?.aborted)
      throw new DOMException("Solicitud cancelada", "AbortError");
    cachedCountries = parseCountries(data);
    return cachedCountries;
  } catch (error: unknown) {
    if (
      signal?.aborted ||
      error instanceof CountryRequestError ||
      (isRecord(error) && error.name === "AbortError")
    )
      throw error;
    if (error instanceof SyntaxError)
      throw new CountryRequestError(
        "La fuente de países no devolvió un JSON válido.",
        "json",
      );
    if (error instanceof TypeError)
      throw new CountryRequestError(
        "No se pudo leer la fuente de países. Revise su conexión y vuelva a intentar.",
        "network",
      );
    throw error instanceof Error
      ? error
      : new CountryRequestError(
          "Ocurrió un problema al cargar los países.",
          "network",
        );
  }
}

export async function fetchCountries(
  signal?: AbortSignal,
): Promise<CountryDetail[]> {
  return [...(await loadCountries(signal))];
}

export async function fetchCountryByCode(
  code: string,
  signal?: AbortSignal,
): Promise<CountryDetail> {
  const normalized = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized))
    throw new CountryRequestError(
      "La dirección debe incluir un código de país de dos letras, por ejemplo SV.",
      "invalid-code",
    );
  const countries = await loadCountries(signal);
  const country = countries.find((item) => item.codes.alpha_2 === normalized);
  if (!country)
    throw new CountryRequestError(
      `No se encontró un país con el código ${normalized}.`,
      "not-found",
    );
  return country;
}
