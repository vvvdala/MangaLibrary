export default function (req, res, next) {
  if (!req.body.data) {
    return next();
  }
  try {
    const parsed = JSON.parse(req.body.data);
    req.body = { ...req.body, ...parsed };
    delete req.body.data;
    next();
  } catch (error) {
    return res.status(400).json({ error: "Invalid JSON in data field" });
  }
}
