import express, { type Express } from 'express';
import { rollTheDice } from './dice-lib';

const PORT: number = parseInt(process.env.PORT || '8080');
const app: Express = express();


app.get('/rolldice', async (req, res) => {
  const rolls = req.query.rolls ? parseInt(req.query.rolls.toString()) : NaN;
  if (isNaN(rolls)) {
    res
      .status(400)
      .send("Request parameter 'rolls' is missing or not a number.");
    return;
  }
  const result = await rollTheDice(rolls, 1, 6);
  res.send(JSON.stringify(result));
});

app.listen(PORT, () => {
  console.log(`Listening for requests on http://localhost:${PORT}`);
});