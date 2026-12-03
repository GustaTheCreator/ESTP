# GBank (ESTP)

Coursework demo for simulating loans, submitting requests and reviewing them as staff. Django serves the React frontend and the API on the same origin. The local demo uses SQLite and runs without an AWS account.

## Run locally

Requires Python 3.12 and Node.js 20 or newer. From the repository root:

```sh
cd gbank/frontend/my-app
npm ci
npm run build
cd ../..
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open [localhost:8000](http://127.0.0.1:8000/). Use **Registar** to create a demo account. Sign in, submit a request and inspect it under **Estado dos Pedidos**. Django saves requests and sessions in the local database.

To review requests, run `python manage.py createsuperuser` from `gbank/`, then sign in through the same page. Open **Administração** to review and update requests. The simulator estimates repayments from the principal, number of months and nominal annual rate. Its estimate excludes fees.

## Configuration

- `GBANK_SECRET_KEY` sets the Django signing key. Without it, the development server generates a key for each process, so sessions expire on restart.
- For MySQL, install `mysqlclient==2.2.6` separately and set `GBANK_DB_HOST`, `GBANK_DB_USER` and `GBANK_DB_PASSWORD`. `GBANK_DB_NAME` and `GBANK_DB_PORT` default to `gbank` and `3306`.
- `AWS/` contains standalone Lambda examples that use boto3. Document validation reads `DOCUMENTS_BUCKET` and email notification reads `NOTIFICATION_SENDER`. The Step Functions definition is a placeholder. Interview scheduling and face recognition are disabled in the demo.

## Verify

```sh
cd gbank
python manage.py check
python manage.py test
cd frontend/my-app
npm test -- --watchAll=false --runInBand "--testMatch=**/*.test.js"
```

Use synthetic records. GBank is a coursework demo prepared for local use.
