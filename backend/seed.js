// Run with: npm run seed
// Creates a default admin account (email: admin@innovation.com / password: Admin@123)
// and a couple of sample departments so the app is usable immediately.
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const Department = require("./models/Department");

const run = async () => {
  await connectDB();

  const adminEmail = "admin@innovation.com";
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("Admin@123", salt);
    await Admin.create({ name: "Super Admin", email: adminEmail, password: hashedPassword });
    console.log(`Default admin created -> email: ${adminEmail} / password: Admin@123`);
  } else {
    console.log("Default admin already exists, skipping.");
  }

  const sampleDepartments = [
    { name: "Computer Science Engineering", code: "CSE" },
    { name: "Electronics & Communication", code: "ECE" },
    { name: "Information Technology", code: "IT" },
  ];

  for (const dept of sampleDepartments) {
    const exists = await Department.findOne({ code: dept.code });
    if (!exists) {
      await Department.create(dept);
      console.log(`Department created: ${dept.name} (${dept.code})`);
    }
  }

  console.log("Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
