const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const config = require('./config');
const { sequelize } = require('./models');

const formsRouter = require('./routes/forms');
const responsesRouter = require('./routes/responses');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/forms', formsRouter);
app.use('/api/responses', responsesRouter);

// init DB and start
(async () => {
  await sequelize.sync();
  app.listen(config.PORT, () => {
    console.log(`Server running on port ${config.PORT}`);
  });
})();
