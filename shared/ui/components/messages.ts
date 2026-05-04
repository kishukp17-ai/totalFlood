export const ERRORS = {
  headersNotFound: (gridSelector = "unknown", error?: Error) =>
    `DynamicTable Error = No headers were found for table with selector '${gridSelector}'.\n${getOptionalMessageOrEmpty(
      error !== null,
      error!.message
    )}`,
  rowsNotFound: (gridSelector = "unknown", error?: Error) =>
    `DynamicTable Error = No rows were found for table with selector '${gridSelector}' (Including empty row).\n${getOptionalMessageOrEmpty(
      error !== null,
      error!.message
    )}`,
  elementNotFoundInGrid: (elementName: string, gridSelector = "unknown", error?: Error) =>
    `DynamicTable Error =  Element '${elementName}' not found in row for table with selector '${gridSelector}'.\n${getOptionalMessageOrEmpty(
      error !== null,
      error!.message
    )}`,
  columnNotFound: (
    columnName: string,
    gridSelector = "unknown",
    columnModel?: Record<string, number>,
    error?: Error
  ) =>
    `DynamicTable Error = Column with name '${columnName}' was not found in the model for table with selector '${gridSelector}'.${getOptionalMessageOrEmpty(
      columnModel !== null,
      `nModel:\n${Object.keys(columnModel!).join("\n")}`
    )}\n${getOptionalMessageOrEmpty(error !== null, error!.message)}`,
  valueNotFoundInGrid: (
    filterType: any,
    gridSelector = "unknown",
    parameters?: Record<string, any>,
    error?: Error
  ) =>
    `DynamicTable Error = Value not found searching by ${filterType} with params (${parameters}) in table with selector ${gridSelector}.\n${getOptionalMessageOrEmpty(
      error !== null,
      error!.message
    )}`,
};
export const LOGS = {
  headersNotFound: (gridSelector = "unknown", error?: Error) =>
    `DynamicTable Error = No headers were found for table with selector '${gridSelector}'.\n${getOptionalMessageOrEmpty(
      error !== null,
      error!.message
    )}`,
};

const getOptionalMessageOrEmpty = (isOptionalWhen: boolean, optionalText: string): string =>
  isOptionalWhen ? optionalText : "";
