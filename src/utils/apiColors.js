export function getMethodColor(method) {
  return (
    {
      GET: "bg-blue-600",
      POST: "bg-green-600",
      PUT: "bg-orange-600",
      PATCH: "bg-yellow-600",
      DELETE: "bg-red-600",
    }[method] || "bg-gray-600"
  );
}

export function getStatusColor(code) {
  if (code.startsWith("2")) return "bg-green-100 text-green-800";
  if (code.startsWith("4")) return "bg-yellow-100 text-yellow-800";
  if (code.startsWith("5")) return "bg-red-100 text-red-800";
  return "bg-gray-100 text-gray-800";
}
