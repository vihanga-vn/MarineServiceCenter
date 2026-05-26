import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

// Creates an admin user from env variables if not present
export const createAdminIfMissing = async () => {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || "Admin";

  if (!adminEmail || !adminPassword) {
    console.warn("ADMIN_EMAIL or ADMIN_PASSWORD not set; skipping admin creation.");
    return;
  }

  try {
    const existing = await User.findOne({ email: adminEmail });
    if (existing) {
      if (existing.role !== "admin") {
        existing.role = "admin";
        await existing.save();
        console.log(`Promoted existing user ${adminEmail} to admin.`);
      } else {
        console.log(`Admin user ${adminEmail} already exists.`);
      }
      return;
    }

    const hashed = await bcrypt.hash(adminPassword, 10);
    const adminUser = new User({ name: adminName, email: adminEmail, password: hashed, role: "admin" });
    await adminUser.save();
    console.log(`Admin user ${adminEmail} created.`);
  } catch (error) {
    console.error("Error creating admin user:", error.message);
  }
};
