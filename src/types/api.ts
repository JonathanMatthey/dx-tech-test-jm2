export interface ApiSpec {
  openapi: string;
  info: {
    title: string;
    version: string;
    description?: string;
    license?: {
      name: string;
      url?: string;
    };
  };
  servers?: Array<{
    url: string;
    description?: string;
  }>;
  paths: Record<string, Record<string, ApiEndpoint>>;
  components?: {
    schemas?: Record<string, ApiSchema>;
  };
}

export interface ApiEndpoint {
  summary?: string;
  description?: string;
  parameters?: ApiParameter[];
  responses: Record<string, ApiResponse>;
  operationId?: string;
  tags?: string[];
  requestBody?: ApiRequestBody;
}

export interface ApiParameter {
  name: string;
  in: "query" | "path" | "header" | "cookie";
  description?: string;
  required?: boolean;
  schema: ApiSchema;
}

export interface ApiResponse {
  description: string;
  content?: Record<
    string,
    {
      schema: ApiSchema;
    }
  >;
  headers?: Record<
    string,
    {
      description?: string;
      schema: ApiSchema;
    }
  >;
}

export interface ApiRequestBody {
  description?: string;
  required?: boolean;
  content: Record<
    string,
    {
      schema: ApiSchema;
    }
  >;
}

export interface ApiSchema {
  type?: string;
  format?: string;
  properties?: Record<string, ApiSchema>;
  items?: ApiSchema;
  required?: string[];
  $ref?: string;
  maximum?: number;
  minimum?: number;
  maxLength?: number;
  minLength?: number;
  enum?: (string | number)[];
  description?: string;
}
