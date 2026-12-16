export const myMiddleWare = (req, res, next) => {
  const data = req.body;

  if ("Deep" !== data.name) {
    return res.status(401).json({
      message: "Not authorised",
      status: false,
    });
  }
  next();
};

export const logger = (req, res, next) => {
  const data = req.body;
  console.log("Looger ----------------->", data);
  next();
};
