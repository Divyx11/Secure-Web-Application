export const logger = (req, res, next) => {
  const data = req.body;
  console.log("Looger ----------------->", data);
  next();
};
