import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MysqlDataSource} from '../datasources';
import {Leads, LeadsRelations} from '../models';

export class LeadsRepository extends DefaultCrudRepository<
  Leads,
  typeof Leads.prototype.Id,
  LeadsRelations
> {
  constructor(
    @inject('datasources.mysql') dataSource: MysqlDataSource,
  ) {
    super(Leads, dataSource);
  }
}
