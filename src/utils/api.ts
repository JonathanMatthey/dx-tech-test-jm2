export function generateEndpointId(method: string, path: string): string {
  return `${method.toLowerCase()}-${path.replace(/[^a-zA-Z0-9]/g, "-")}`;
}