export function isUser(user) {
  return (
    user !== null &&
    typeof user === "object" &&
    !Array.isArray(user) &&
    typeof user.id === "number" &&
    typeof user.email === "string" &&
    typeof user.username === "string" &&
    user.name !== null &&
    typeof user.name === "object" &&
    typeof user.name.firstname === "string" &&
    typeof user.name.lastname === "string" &&
    typeof user.phone === "string" &&
    user.address !== null &&
    typeof user.address === "object" &&
    typeof user.address.street === "string" &&
    typeof user.address.number === "number" &&
    typeof user.address.city === "string" &&
    typeof user.address.zipcode === "string"
  );
}
