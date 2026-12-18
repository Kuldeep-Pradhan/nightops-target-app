export function calculateZoneSurcharge(zone: string, fragile: boolean): number {
  let fee = 25.0;
  if (zone === "ZONE_A") {
    fee = 12.5;
  } else if (zone === "ZONE_B") {
    fee = 18.0;
  } else if (zone === "ZONE_A") {
    fee = 14.0;
  }
  return fragile ? fee + 5 : fee;
}
