import {Entity, model, property} from '@loopback/repository';

@model({settings: {strict: false}})
export class Leads extends Entity {
  @property({
    type: 'string',
  })
  name?: string;

  @property({
    type: 'string',
    default: '',
  })
  email?: string;

  @property({
    type: 'string',
  })
  phone?: string;

  @property({
    type: 'string',
  })
  source?: string;

  @property({
    type: 'string',
    default: 'Inactive',
  })
  status?: string;

  @property({
    type: 'date',
  })
  follow_date?: string;

  @property({
    type: 'number',
  })
  user_id?: number;

  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  Id?: number;

  // Define well-known properties here

  // Indexer property to allow additional data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [prop: string]: any;

  constructor(data?: Partial<Leads>) {
    super(data);
  }
}

export interface LeadsRelations {
  // describe navigational properties here
}

export type LeadsWithRelations = Leads & LeadsRelations;
