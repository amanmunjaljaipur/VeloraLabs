import { SCHOOLS_ONLY } from "@/lib/tracks";

export function mapHomepageRoleToAudience(role: string): string {
  switch (role) {
    case "Student":
    case "Parent":
    case "Teacher":
      return "students";
    case "Engineer":
      return "engineers";
    case "Product Manager":
      return "professionals";
    default:
      // Schools-only: anything unrecognised books on the student track.
      return SCHOOLS_ONLY ? "students" : "professionals";
  }
}
