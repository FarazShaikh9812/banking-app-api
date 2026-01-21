export const validateRegister = (req, res, next) => {
  const { fullName, email, phone, password, accountType } = req.body;

  //All validation
  if (!fullName || !email || !phone || !password || !accountType) {
    return res.status(400).json({
      error: "All fields fullName, email, phone, accountType are required",
    });
  }

  //Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: "Invalid email format",
    });
  }

  // Phone validation (10 digits)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    return res.status(400).json({
      error: "Phone number must be 10 digits",
    });
  }

  // Password strength
  if (password.length < 6) {
    return res.status(400).json({
      error: "Password must be at least 6 characters",
    });
  }

  // Account type validation
  if (!["Savings", "Current"].includes(accountType)) {
    return res.status(400).json({
      error: "Account type must be Savings or Current",
    });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: "Invalid email format",
    });
  }

  next();
};
