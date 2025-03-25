export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).json({ message: "Method Not Allowed" });
  
    try {
      const { usernameOrEmail, password } = req.body;
      
      const response = await fetch("YOUR_BACKEND_LOGIN_API_URL", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail, password }),
      });
  
      if (!response.ok) throw new Error("Invalid credentials");
  
      const data = await response.json();
      res.status(200).json(data);
    } catch (error) {
      res.status(400).json({ message: "Authentication failed" });
    }
  }
  