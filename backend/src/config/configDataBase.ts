import { EmpresaEntity } from "src/models/empresa/empresa";
import { PagoEntity } from "src/models/pago/pago";
import { TramiteEntity } from "src/models/tramite/tramite";
import { UserEntity } from "src/models/user/user";

export const configDB = {
      type: (process.env.DATABASE_TYPE as 'mysql')||'mysql',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT|| '3306',10),
      username: process.env.DATABASE_USER|| 'root',
      password: process.env.DATABASE_PASSWORD|| '',
      database: process.env.DATABASE_NAME ||'Gestion',
      entities: [UserEntity,EmpresaEntity,TramiteEntity,PagoEntity],
      synchronize: false,//solo para dev true
    }