export type ApiResponse = {
  ok: boolean;
  status: number;
  headers: Record<string, string>;
  responseBody: any;
};

export type ApiOptions = {
  failOnStatusCode?: boolean;
  timeout?: number;
};
