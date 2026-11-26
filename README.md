To install dependencies:
```sh
bun install
```

To launch database:
```sh
docker pull postgres
docker run --rm --name <container_name> -e POSTGRES_PASSWORD=<password> -p 5432:5432 postgres
```
then set database url in `.env` as: `DATABASE_URL=postgres://<user>:<password>@<host>:<port>/<database>`
where: 
- `<user>` is arbitrary (usually just 'postgres'), 
- `<password>` is as set in `docker run ...`, 
- `<host>` is localhost OR target IPv4/URL,
- `<port>` is as set in `docker run ...`,
- `<database>` as set in `docker run ...`, defaults to `<user>`

To run:
```sh
bun run dev
```

![alttext](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLbCusK8ruoaY5oyhwP9ppYNCZQvzwhOc-UR_Yprb2VA&s=10)

open http://localhost:3000
