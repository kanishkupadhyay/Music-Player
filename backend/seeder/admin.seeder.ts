import { User } from "../models/user.ts";

const ADMIN_EMAIL = "kanishkupadhyay5@gmail.com";

const seedAdmin = async () => {
  await User.updateOne(
    { email: ADMIN_EMAIL },
    { $set: { isAdmin: true } },
  );
};

export default seedAdmin;
