export function isUser(user) {
  return (
    typeof user?.id === "number" &&
    typeof user.email === "string" &&
    typeof user.username === "string" &&
    typeof user.name?.firstname === "string" &&
    typeof user.name.lastname === "string" &&
    typeof user.phone === "string" &&
    typeof user.address?.street === "string" &&
    typeof user.address.number === "number" &&
    typeof user.address.city === "string" &&
    typeof user.address.zipcode === "string"
  );
}
